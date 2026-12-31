import { and, count, eq, inArray, isNotNull, sql } from "drizzle-orm";

import db from "@/db/drizzle";
import { classCourses, classes, courses, students } from "@/db/schema";

const findByName = (name: string) =>
  db.query.classes.findFirst({
    where: sql`lower(${classes.name}) = lower(${name})`,
  });

// "dds 2027" and "DDS 2027" are the same class: returns the name already in
// use, creating the class when it is new
export const ensureClass = async (name: string | null) => {
  if (!name) return null;

  const existing = await findByName(name);
  if (existing) return existing.name;

  await db.insert(classes).values({ name }).onConflictDoNothing();

  return name;
};

export const getClasses = async () => {
  const [list, open, people] = await Promise.all([
    db.query.classes.findMany({ orderBy: (c, { asc }) => [asc(c.name)] }),
    db.query.classCourses.findMany(),
    db
      .select({
        name: sql<string>`lower(${students.className})`,
        total: count(),
      })
      .from(students)
      .where(isNotNull(students.className))
      .groupBy(sql`lower(${students.className})`),
  ]);
  const totals = new Map(people.map((p) => [p.name, p.total]));

  return list.map(({ id, name }) => ({
    id,
    name,
    students: totals.get(name.toLowerCase()) ?? 0,
    courseIds: open.filter((o) => o.classId === id).map((o) => o.courseId),
  }));
};

export const getClass = async (id: number) =>
  (await getClasses()).find((c) => c.id === id) ?? null;

const onlyExisting = async (ids: number[]) =>
  ids.length
    ? (
        await db
          .select({ id: courses.id })
          .from(courses)
          .where(inArray(courses.id, ids))
      ).map((c) => c.id)
    : [];

export const isNameTaken = async (name: string, exceptId?: number) => {
  const found = await findByName(name);

  return !!found && found.id !== exceptId;
};

export const createClass = async (name: string, courseIds: number[]) => {
  const ids = await onlyExisting(courseIds);

  const id = await db.transaction(async (tx) => {
    const [row] = await tx.insert(classes).values({ name }).returning();
    if (ids.length) {
      await tx
        .insert(classCourses)
        .values(ids.map((courseId) => ({ classId: row.id, courseId })));
    }
    return row.id;
  });

  return getClass(id);
};

export const updateClass = async (
  id: number,
  previousName: string,
  name: string,
  courseIds: number[],
) => {
  const ids = await onlyExisting(courseIds);

  await db.transaction(async (tx) => {
    await tx.update(classes).set({ name }).where(eq(classes.id, id));
    // The students follow the new name
    await tx
      .update(students)
      .set({ className: name })
      .where(sql`lower(${students.className}) = lower(${previousName})`);
    await tx.delete(classCourses).where(eq(classCourses.classId, id));
    if (ids.length) {
      await tx
        .insert(classCourses)
        .values(ids.map((courseId) => ({ classId: id, courseId })));
    }
  });

  return getClass(id);
};

export const setClassCourse = async (
  classId: number,
  courseId: number,
  allowed: boolean,
) => {
  if (allowed) {
    await db
      .insert(classCourses)
      .values({ classId, courseId })
      .onConflictDoNothing();
    return;
  }

  await db
    .delete(classCourses)
    .where(
      and(
        eq(classCourses.classId, classId),
        eq(classCourses.courseId, courseId),
      ),
    );
};

export const deleteClass = (id: number) =>
  db.delete(classes).where(eq(classes.id, id));
