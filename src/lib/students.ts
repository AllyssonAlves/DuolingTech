import { clerkClient } from "@clerk/nextjs/server";
import { and, countDistinct, eq } from "drizzle-orm";

import db from "@/db/drizzle";
import {
  admin,
  challengeProgress,
  challenges,
  lessons,
  units,
  userProgress,
  userSubscription,
} from "@/db/schema";

const PAGE_SIZE = 500;

type Account = {
  id: string;
  name: string;
  email: string | null;
  imageUrl: string | null;
  createdAt: number | null;
  lastSignInAt: number | null;
};

type ClerkUser = Awaited<
  ReturnType<Awaited<ReturnType<typeof clerkClient>>["users"]["getUser"]>
>;

const toAccount = (user: ClerkUser): Account => ({
  id: user.id,
  name: [user.firstName, user.lastName].filter(Boolean).join(" "),
  email:
    user.emailAddresses.find((e) => e.id === user.primaryEmailAddressId)
      ?.emailAddress ??
    user.emailAddresses[0]?.emailAddress ??
    null,
  imageUrl: user.imageUrl,
  createdAt: user.createdAt,
  lastSignInAt: user.lastSignInAt,
});

export const isNotFound = (error: unknown) =>
  typeof error === "object" &&
  error !== null &&
  "status" in error &&
  error.status === 404;

const getAccounts = async () => {
  const client = await clerkClient();
  const accounts: Account[] = [];

  for (let offset = 0; ; offset += PAGE_SIZE) {
    const { data } = await client.users.getUserList({
      limit: PAGE_SIZE,
      offset,
    });
    accounts.push(...data.map(toAccount));
    if (data.length < PAGE_SIZE) return accounts;
  }
};

const getAccount = async (id: string) => {
  try {
    const client = await clerkClient();
    return toAccount(await client.users.getUser(id));
  } catch (error) {
    if (isNotFound(error)) return null;
    throw error;
  }
};

const percentage = (done: number, total: number) =>
  total ? Math.round((done / total) * 100) : 0;

// Everyone with an account, including those who have not chosen a course yet
export const getStudents = async () => {
  const [accounts, progress, totals, answers, admins] = await Promise.all([
    getAccounts(),
    db.query.userProgress.findMany({ with: { activeCourse: true } }),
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
  ]);

  const accountById = new Map(accounts.map((a) => [a.id, a]));
  const progressById = new Map(progress.map((p) => [p.userId, p]));
  const adminIds = new Set(admins.map((a) => a.userId));
  const ids = new Set([...accountById.keys(), ...progressById.keys()]);

  return [...ids].map((id) => {
    const account = accountById.get(id);
    const row = progressById.get(id);
    const courseId = row?.activeCourseId;
    const total = totals.find((t) => t.courseId === courseId)?.total ?? 0;
    const done =
      answers.find((a) => a.userId === id && a.courseId === courseId)?.done ??
      0;

    return {
      id,
      name: account?.name || row?.userName || "Sem nome",
      email: account?.email ?? null,
      imageUrl: account?.imageUrl ?? row?.userImageSrc ?? null,
      createdAt: account?.createdAt ?? null,
      lastSignInAt: account?.lastSignInAt ?? null,
      hasAccount: !!account,
      isAdmin: adminIds.has(id),
      enrolled: !!row,
      course: row?.activeCourse?.title ?? null,
      points: row?.points ?? null,
      hearts: row?.hearts ?? null,
      done,
      total,
      percentage: percentage(done, total),
    };
  });
};

export const getStudent = async (id: string) => {
  const [account, row, isAdmin] = await Promise.all([
    getAccount(id),
    db.query.userProgress.findFirst({
      where: eq(userProgress.userId, id),
      with: { activeCourse: true },
    }),
    db.query.admin.findFirst({ where: eq(admin.userId, id) }),
  ]);

  if (!account && !row) return null;

  const courseUnits = row?.activeCourseId
    ? await db.query.units.findMany({
        where: eq(units.courseId, row.activeCourseId),
        orderBy: (u, { asc }) => [asc(u.order)],
        with: {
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

  const unitsProgress = courseUnits.map((unit) => {
    const lessonsProgress = unit.lessons.map((lesson) => {
      const total = lesson.challenges.length;
      const done = lesson.challenges.filter(
        (c) => c.challengeProgress.length > 0,
      ).length;
      return { id: lesson.id, title: lesson.title, done, total };
    });
    const done = lessonsProgress.reduce((sum, l) => sum + l.done, 0);
    const total = lessonsProgress.reduce((sum, l) => sum + l.total, 0);

    return {
      id: unit.id,
      title: unit.title,
      description: unit.description,
      done,
      total,
      percentage: percentage(done, total),
      lessons: lessonsProgress,
    };
  });

  const done = unitsProgress.reduce((sum, u) => sum + u.done, 0);
  const total = unitsProgress.reduce((sum, u) => sum + u.total, 0);

  return {
    id,
    name: account?.name || row?.userName || "Sem nome",
    email: account?.email ?? null,
    imageUrl: account?.imageUrl ?? row?.userImageSrc ?? null,
    createdAt: account?.createdAt ?? null,
    lastSignInAt: account?.lastSignInAt ?? null,
    hasAccount: !!account,
    isAdmin: !!isAdmin,
    enrolled: !!row,
    course: row?.activeCourse?.title ?? null,
    points: row?.points ?? null,
    hearts: row?.hearts ?? null,
    done,
    total,
    percentage: percentage(done, total),
    units: unitsProgress,
  };
};

export const updateStudent = async (
  id: string,
  data: { name: string; points?: number; hearts?: number },
) => {
  // Clerk keeps the name; without this it would come back on the next course change
  try {
    const client = await clerkClient();
    const [firstName, ...rest] = data.name.split(/\s+/);
    await client.users.updateUser(id, { firstName, lastName: rest.join(" ") });
  } catch (error) {
    if (!isNotFound(error)) throw error;
  }

  await db
    .update(userProgress)
    .set({ userName: data.name, points: data.points, hearts: data.hearts })
    .where(eq(userProgress.userId, id));
};

export const resetStudent = async (id: string) => {
  await db.transaction(async (tx) => {
    await tx.delete(challengeProgress).where(eq(challengeProgress.userId, id));
    await tx
      .update(userProgress)
      .set({ points: 0, hearts: 5 })
      .where(eq(userProgress.userId, id));
  });
};

export const hasSubscription = async (id: string) =>
  !!(await db.query.userSubscription.findFirst({
    where: eq(userSubscription.userId, id),
  }));

// Removes the sign-in account first: if that fails, no progress is lost
export const deleteStudent = async (id: string) => {
  try {
    const client = await clerkClient();
    await client.users.deleteUser(id);
  } catch (error) {
    if (!isNotFound(error)) throw error;
  }

  await db.transaction(async (tx) => {
    await tx.delete(challengeProgress).where(eq(challengeProgress.userId, id));
    await tx.delete(userProgress).where(eq(userProgress.userId, id));
  });
};
