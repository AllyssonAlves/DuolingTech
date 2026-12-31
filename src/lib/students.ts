import { and, countDistinct, eq, sql } from "drizzle-orm";

import db from "@/db/drizzle";
import {
  admin,
  challengeProgress,
  challenges,
  lessons,
  studentCourses,
  students,
  units,
  userProgress,
  userSubscription,
} from "@/db/schema";
import { displayName } from "./auth";
import { ensureClass, getClasses } from "./classes";
import { createTemporaryPassword } from "./passwords";
import { CourseRules } from "./student-input";
import { createAdminClient } from "./supabase-admin";

const percentage = (done: number, total: number) =>
  total ? Math.round((done / total) * 100) : 0;

const getLastSignIns = async (id?: string) => {
  const rows = await db.execute<{ id: string; last: string | null }>(
    id
      ? sql`select id::text as id, last_sign_in_at::text as last from auth.users where id::text = ${id}`
      : sql`select id::text as id, last_sign_in_at::text as last from auth.users`,
  );

  return new Map(
    rows.map((row) => [row.id, row.last ? new Date(row.last) : null]),
  );
};

type Student = typeof students.$inferSelect;
type Progress = Pick<
  typeof userProgress.$inferSelect,
  "points" | "hearts" | "activeCourseId"
> & { activeCourse: { title: string } | null };

const toRecord = (
  student: Student,
  row: Progress | undefined,
  extra: {
    isAdmin: boolean;
    lastSignInAt: Date | null;
    done: number;
    total: number;
  },
) => ({
  id: student.userId,
  name: student.name,
  email: student.email,
  className: student.className,
  status: student.blocked
    ? "blocked"
    : student.mustChangePassword
      ? "pending"
      : "active",
  createdAt: student.createdAt,
  enrolled: !!row,
  course: row?.activeCourse?.title ?? null,
  points: row?.points ?? null,
  hearts: row?.hearts ?? null,
  ...extra,
  percentage: percentage(extra.done, extra.total),
});

// What each student may open, and whether it came from the class or from an
// exception made for that student
const loadAccess = async () => {
  const [allCourses, classList, exceptions] = await Promise.all([
    db.query.courses.findMany({ orderBy: (c, { asc }) => [asc(c.id)] }),
    getClasses(),
    db.query.studentCourses.findMany(),
  ]);
  const openByClass = new Map(
    classList.map((c) => [c.name.toLowerCase(), new Set(c.courseIds)]),
  );
  const exceptionByKey = new Map(
    exceptions.map((e) => [`${e.userId}:${e.courseId}`, e.allowed]),
  );

  return (student: Student, isAdmin: boolean) => {
    const fromClass = openByClass.get(student.className?.toLowerCase() ?? "");

    return allCourses.map(({ id, title }) => {
      const exception = exceptionByKey.get(`${student.userId}:${id}`);

      return {
        id,
        title,
        byClass: !!fromClass?.has(id),
        exception: exception ?? null,
        allowed: isAdmin || (exception ?? !!fromClass?.has(id)),
      };
    });
  };
};

export const getStudents = async () => {
  const [
    people,
    progress,
    allCourses,
    totals,
    answers,
    admins,
    lastSignIns,
    accessOf,
  ] = await Promise.all([
    db.query.students.findMany(),
    db.query.userProgress.findMany({ with: { activeCourse: true } }),
    db.query.courses.findMany({ orderBy: (c, { asc }) => [asc(c.id)] }),
    db
      .select({
        courseId: units.courseId,
        total: countDistinct(challenges.id),
      })
      .from(challenges)
      .innerJoin(lessons, eq(lessons.id, challenges.lessonId))
      .innerJoin(units, eq(units.id, lessons.unitId))
      .groupBy(units.courseId),
    db
      .select({
        userId: challengeProgress.userId,
        courseId: units.courseId,
        done: countDistinct(challengeProgress.challengeId),
      })
      .from(challengeProgress)
      .innerJoin(challenges, eq(challenges.id, challengeProgress.challengeId))
      .innerJoin(lessons, eq(lessons.id, challenges.lessonId))
      .innerJoin(units, eq(units.id, lessons.unitId))
      .where(eq(challengeProgress.completed, true))
      .groupBy(challengeProgress.userId, units.courseId),
    db.query.admin.findMany(),
    getLastSignIns(),
    loadAccess(),
  ]);

  const progressById = new Map(progress.map((p) => [p.userId, p]));
  const totalByCourse = new Map(totals.map((t) => [t.courseId, t.total]));
  const doneByKey = new Map(
    answers.map((a) => [`${a.userId}:${a.courseId}`, a.done]),
  );
  const adminIds = new Set(admins.map((a) => a.userId));

  return people.map((student) => {
    const row = progressById.get(student.userId);
    const courseId = row?.activeCourseId;
    const doneIn = (id?: number | null) =>
      doneByKey.get(`${student.userId}:${id}`) ?? 0;

    return {
      ...toRecord(student, row, {
        isAdmin: adminIds.has(student.userId),
        lastSignInAt: lastSignIns.get(student.userId) ?? null,
        done: doneIn(courseId),
        total: courseId ? (totalByCourse.get(courseId) ?? 0) : 0,
      }),
      openCourses: accessOf(student, adminIds.has(student.userId)).filter(
        (c) => c.allowed,
      ).length,
      totalCourses: allCourses.length,
      // The chosen course and any other one already started
      courses: allCourses
        .filter(({ id }) => id === courseId || doneIn(id) > 0)
        .map(({ id, title }) => ({
          id,
          title,
          done: doneIn(id),
          total: totalByCourse.get(id) ?? 0,
          percentage: percentage(doneIn(id), totalByCourse.get(id) ?? 0),
        })),
    };
  });
};

export const getStudent = async (id: string) => {
  const student = await db.query.students.findFirst({
    where: eq(students.userId, id),
  });

  if (!student) return null;

  const [row, adminRow, lastSignIns, accessOf] = await Promise.all([
    db.query.userProgress.findFirst({
      where: eq(userProgress.userId, id),
      with: { activeCourse: true },
    }),
    db.query.admin.findFirst({ where: eq(admin.userId, id) }),
    getLastSignIns(id),
    loadAccess(),
  ]);
  const access = accessOf(student, !!adminRow);

  const allUnits = row
    ? await db.query.units.findMany({
        orderBy: (u, { asc }) => [asc(u.order)],
        with: {
          course: { columns: { id: true, title: true } },
          lessons: {
            orderBy: (l, { asc }) => [asc(l.order)],
            with: {
              challenges: {
                columns: { id: true },
                with: {
                  challengeProgress: {
                    columns: { id: true },
                    where: and(
                      eq(challengeProgress.userId, id),
                      eq(challengeProgress.completed, true),
                    ),
                  },
                },
              },
            },
          },
        },
      })
    : [];

  const unitsProgress = allUnits.map((unit) => {
    const lessonsProgress = unit.lessons.map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      done: lesson.challenges.filter((c) => c.challengeProgress.length > 0)
        .length,
      total: lesson.challenges.length,
    }));
    const done = lessonsProgress.reduce((sum, l) => sum + l.done, 0);
    const total = lessonsProgress.reduce((sum, l) => sum + l.total, 0);

    return {
      id: unit.id,
      title: unit.title,
      description: unit.description,
      course: unit.course,
      done,
      total,
      percentage: percentage(done, total),
      lessons: lessonsProgress,
    };
  });

  const summarize = (list: typeof unitsProgress) => ({
    done: list.reduce((sum, u) => sum + u.done, 0),
    total: list.reduce((sum, u) => sum + u.total, 0),
  });
  const courseIds = [...new Set(unitsProgress.map((u) => u.course.id))].sort(
    (a, b) => a - b,
  );

  return {
    ...toRecord(student, row, {
      isAdmin: !!adminRow,
      lastSignInAt: lastSignIns.get(id) ?? null,
      ...summarize(
        unitsProgress.filter((u) => u.course.id === row?.activeCourseId),
      ),
    }),
    access,
    courseRules: Object.fromEntries(
      access
        .filter((c) => c.exception !== null)
        .map((c) => [c.id, c.exception ? "allow" : "block"]),
    ) as CourseRules,
    // The chosen course and any other one already started
    courses: courseIds
      .map((courseId) => {
        const list = unitsProgress.filter((u) => u.course.id === courseId);
        const { done, total } = summarize(list);

        return {
          id: courseId,
          title: list[0].course.title,
          done,
          total,
          percentage: percentage(done, total),
          units: list,
        };
      })
      .filter((c) => c.id === row?.activeCourseId || c.done > 0),
  };
};

export type NewStudent = { name: string; email: string };
export type CreatedStudent = NewStudent & { password?: string; error?: string };

export const createStudent = async (
  { name, email }: NewStudent,
  className: string | null,
): Promise<CreatedStudent> => {
  const existing = await db.query.students.findFirst({
    where: eq(students.email, email),
  });
  if (existing) return { name, email, error: "Já está cadastrado" };

  const supabase = createAdminClient();
  const password = createTemporaryPassword();
  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

  if (error) {
    console.error("Student creation failed", error.code, error.status);
    return {
      name,
      email,
      error:
        error.code === "email_exists"
          ? "Este e-mail já tem um login no Supabase"
          : error.code === "validation_failed" ||
              error.code === "email_address_invalid"
            ? "E-mail inválido"
            : "Não foi possível cadastrar. Tente de novo",
    };
  }

  try {
    await db
      .insert(students)
      .values({ userId: data.user.id, name, email, className });
  } catch (cause) {
    // Without the row the login would be useless and would block a new attempt
    await supabase.auth.admin.deleteUser(data.user.id);
    throw cause;
  }

  return { name, email, password };
};

export const resetPassword = async (id: string) => {
  const password = createTemporaryPassword();
  const { error } = await createAdminClient().auth.admin.updateUserById(id, {
    password,
  });
  if (error) throw error;

  await db
    .update(students)
    .set({ mustChangePassword: true, sessionsValidFrom: new Date() })
    .where(eq(students.userId, id));

  return password;
};

export const updateStudent = async (
  id: string,
  data: {
    name: string;
    email: string;
    className: string | null;
    blocked: boolean;
    points?: number;
    hearts?: number;
    courseRules?: CourseRules;
  },
) => {
  const current = await db.query.students.findFirst({
    where: eq(students.userId, id),
  });

  if (current && current.email !== data.email) {
    const { error } = await createAdminClient().auth.admin.updateUserById(id, {
      email: data.email,
      email_confirm: true,
    });
    if (error) throw error;
  }

  const className = await ensureClass(data.className);
  const known = new Set(
    (await db.query.courses.findMany({ columns: { id: true } })).map(
      (c) => c.id,
    ),
  );

  await db.transaction(async (tx) => {
    await tx
      .update(students)
      .set({
        name: data.name,
        email: data.email,
        className,
        blocked: data.blocked,
      })
      .where(eq(students.userId, id));
    await tx
      .update(userProgress)
      .set({
        userName: displayName(data.name),
        points: data.points,
        hearts: data.hearts,
      })
      .where(eq(userProgress.userId, id));

    if (!data.courseRules) return;

    const rules = Object.entries(data.courseRules)
      .map(([courseId, rule]) => ({
        userId: id,
        courseId: Number(courseId),
        allowed: rule === "allow",
      }))
      .filter((rule) => known.has(rule.courseId));

    await tx.delete(studentCourses).where(eq(studentCourses.userId, id));
    if (rules.length) await tx.insert(studentCourses).values(rules);
  });
};

export const resetProgress = async (id: string) => {
  await db.transaction(async (tx) => {
    await tx.delete(challengeProgress).where(eq(challengeProgress.userId, id));
    await tx
      .update(userProgress)
      .set({ points: 0, spent: 0, hearts: 5 })
      .where(eq(userProgress.userId, id));
  });
};

export const hasSubscription = async (id: string) =>
  !!(await db.query.userSubscription.findFirst({
    where: eq(userSubscription.userId, id),
  }));

// Removes the login first: if that fails, no progress is lost
export const deleteStudent = async (id: string) => {
  const { error } = await createAdminClient().auth.admin.deleteUser(id);
  if (error && error.code !== "user_not_found") throw error;

  await db.transaction(async (tx) => {
    await tx.delete(challengeProgress).where(eq(challengeProgress.userId, id));
    await tx.delete(userProgress).where(eq(userProgress.userId, id));
    await tx.delete(students).where(eq(students.userId, id));
  });
};
