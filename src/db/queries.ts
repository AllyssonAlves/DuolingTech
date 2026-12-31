import { cache } from "react";

import { auth, currentUser } from "@/lib/auth";
import { POINTS_TO_REFILL } from "@/constants";
import { and, countDistinct, desc, eq, inArray, sql } from "drizzle-orm";
import db from "./drizzle";
import {
  admin,
  challengeProgress,
  challenges,
  classCourses,
  classes,
  courses,
  lessons,
  studentCourses,
  students,
  units,
  userProgress,
  userSubscription,
} from "./schema";

// Which courses the signed-in person may open. Teachers may open all of them
export const getCourseAccess = cache(async () => {
  const student = await currentUser();
  const none = { all: false, ids: new Set<number>() };

  if (!student) return none;
  if (await getIsAdmin()) return { ...none, all: true };

  const [fromClass, exceptions] = await Promise.all([
    student.className
      ? db
          .select({ courseId: classCourses.courseId })
          .from(classCourses)
          .innerJoin(classes, eq(classes.id, classCourses.classId))
          .where(sql`lower(${classes.name}) = lower(${student.className})`)
      : [],
    db.query.studentCourses.findMany({
      where: eq(studentCourses.userId, student.userId),
    }),
  ]);

  const ids = new Set(fromClass.map((row) => row.courseId));
  exceptions.forEach(({ courseId, allowed }) =>
    allowed ? ids.add(courseId) : ids.delete(courseId),
  );

  return { all: false, ids };
});

export const canOpenCourse = async (courseId: number) => {
  const access = await getCourseAccess();

  return access.all || access.ids.has(courseId);
};

export const canAnswerChallenge = async (challengeId: number) => {
  const [row] = await db
    .select({ courseId: units.courseId })
    .from(challenges)
    .innerJoin(lessons, eq(lessons.id, challenges.lessonId))
    .innerJoin(units, eq(units.id, lessons.unitId))
    .where(eq(challenges.id, challengeId));

  return !!row && canOpenCourse(row.courseId);
};

// Hearts can always be won back by doing a finished activity again. Until there
// is one to do again, the refill is free, so a beginner never gets stuck.
export const getRefillPrice = cache(async () => {
  const { userId } = await auth();

  if (!userId) return POINTS_TO_REFILL;

  const started = db
    .select({ id: challenges.lessonId })
    .from(challengeProgress)
    .innerJoin(challenges, eq(challenges.id, challengeProgress.challengeId))
    .where(
      and(
        eq(challengeProgress.userId, userId),
        eq(challengeProgress.completed, true),
      ),
    );

  const finished = await db
    .select({ courseId: units.courseId })
    .from(lessons)
    .innerJoin(units, eq(units.id, lessons.unitId))
    .innerJoin(challenges, eq(challenges.lessonId, lessons.id))
    .leftJoin(
      challengeProgress,
      and(
        eq(challengeProgress.challengeId, challenges.id),
        eq(challengeProgress.userId, userId),
        eq(challengeProgress.completed, true),
      ),
    )
    .where(inArray(lessons.id, started))
    .groupBy(lessons.id, units.courseId)
    .having(
      eq(
        countDistinct(challenges.id),
        countDistinct(challengeProgress.challengeId),
      ),
    );
  const access = await getCourseAccess();

  return finished.some((l) => access.all || access.ids.has(l.courseId))
    ? POINTS_TO_REFILL
    : 0;
});

export const getUserProgress = cache(async () => {
  const { userId } = await auth();

  if (!userId) return null;

  const data = await db.query.userProgress.findFirst({
    where: eq(userProgress.userId, userId),
    with: {
      activeCourse: true,
    },
  });

  // A course locked after being chosen stops being the current one
  if (data?.activeCourseId && !(await canOpenCourse(data.activeCourseId))) {
    return { ...data, activeCourseId: null, activeCourse: null };
  }

  return data;
});

export const getUnits = cache(async () => {
  const { userId } = await auth();
  const userProgress = await getUserProgress();

  if (!userId || !userProgress?.activeCourseId) return [];

  const data = await db.query.units.findMany({
    orderBy: (units, { asc }) => [asc(units.order)],
    where: eq(units.courseId, userProgress.activeCourseId),
    with: {
      lessons: {
        orderBy: (lessons, { asc }) => [asc(lessons.order)],
        with: {
          challenges: {
            orderBy: (challenges, { asc }) => [asc(challenges.order)],
            with: {
              challengeProgress: {
                where: eq(challengeProgress.userId, userId),
              },
            },
          },
        },
      },
    },
  });

  const normalizedData = data.map((units) => {
    const lessonWithCompletedStatus = units.lessons.map((lesson) => {
      if (lesson.challenges.length === 0) {
        return { ...lesson, completed: false };
      }
      const allCompletedChallenges = lesson.challenges.every((challenge) => {
        return (
          challenge.challengeProgress &&
          challenge.challengeProgress.length > 0 &&
          challenge.challengeProgress.every((progress) => progress.completed)
        );
      });

      return { ...lesson, completed: allCompletedChallenges };
    });

    return { ...units, lessons: lessonWithCompletedStatus };
  });

  return normalizedData;
});

export const getCourses = cache(async () => {
  const [data, access] = await Promise.all([
    db.query.courses.findMany({ orderBy: (c, { asc }) => [asc(c.id)] }),
    getCourseAccess(),
  ]);

  return data.map((course) => ({
    ...course,
    locked: !access.all && !access.ids.has(course.id),
  }));
});

export const getCourseById = cache(async (courseId: number) => {
  const data = await db.query.courses.findFirst({
    where: eq(courses.id, courseId),
    with: {
      units: {
        orderBy: (units, { asc }) => [asc(units.order)],
        with: {
          lessons: {
            orderBy: (lessons, { asc }) => [asc(lessons.order)],
          },
        },
      },
    },
  });

  return data;
});

export const getCourseProgress = cache(async () => {
  const { userId } = await auth();
  const userProgress = await getUserProgress();

  if (!userId || !userProgress?.activeCourseId) {
    return null;
  }

  const unitsInActiveCourse = await db.query.units.findMany({
    orderBy: (units, { asc }) => [asc(units.order)],
    where: eq(units.courseId, userProgress.activeCourseId),
    with: {
      lessons: {
        orderBy: (lessons, { asc }) => [asc(lessons.order)],
        with: {
          unit: true,
          challenges: {
            with: {
              challengeProgress: {
                where: eq(challengeProgress.userId, userId),
              },
            },
          },
        },
      },
    },
  });

  const firstUnCompletedLesson = unitsInActiveCourse
    .flatMap((unit) => unit.lessons)
    .find((lesson) => {
      return lesson.challenges.some((challenge) => {
        return (
          !challenge.challengeProgress ||
          challenge.challengeProgress.length === 0 ||
          challenge.challengeProgress.some(
            (progress) => progress.completed === false,
          )
        );
      });
    });

  return {
    activeLesson: firstUnCompletedLesson,
    activeLessonId: firstUnCompletedLesson?.id,
  };
});

export const getLesson = cache(async (id?: number) => {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  const courseProgress = await getCourseProgress();

  const lessonId = id || courseProgress?.activeLessonId;

  if (!lessonId) {
    return null;
  }

  const data = await db.query.lessons.findFirst({
    where: eq(lessons.id, lessonId),
    with: {
      unit: { columns: { courseId: true } },
      challenges: {
        orderBy: (challenges, { asc }) => [asc(challenges.order)],
        with: {
          challengeOptions: {
            orderBy: (options, { asc }) => [asc(options.id)],
          },
          challengeProgress: {
            where: eq(challengeProgress.userId, userId),
          },
        },
      },
    },
  });

  if (!data || !data.challenges) {
    return null;
  }

  if (!(await canOpenCourse(data.unit.courseId))) {
    return null;
  }

  const normalizedChallenges = data.challenges.map((challenge) => {
    const completed =
      challenge.challengeProgress &&
      challenge.challengeProgress.length > 0 &&
      challenge.challengeProgress.every((progress) => progress.completed);

    return { ...challenge, completed };
  });

  return {
    ...data,
    challenges: normalizedChallenges,
  };
});

const DAT_IN_MS = 86_400_000;
export const getLessonPercentage = cache(async () => {
  const courseProgress = await getCourseProgress();

  if (!courseProgress?.activeLessonId) {
    return 0;
  }

  const lesson = await getLesson(courseProgress.activeLessonId);

  if (!lesson) {
    return 0;
  }

  const completedChallenges = lesson.challenges.filter(
    (challenge) => challenge.completed,
  );

  const percentage = Math.round(
    (completedChallenges.length / lesson.challenges.length) * 100,
  );

  return percentage;
});

export const getUserSubscription = cache(async () => {
  const { userId } = await auth();

  if (!userId) return null;

  const data = await db.query.userSubscription.findFirst({
    where: eq(userSubscription.userId, userId),
  });

  if (!data) return null;

  // Add plus day free
  const isActive =
    data.stripePriceId &&
    data.stripeCurrentPeriodEnd.getTime() + DAT_IN_MS > Date.now();

  return {
    ...data,
    isActive: !!isActive,
  };
});

// Each student sees the ranking of their own class
export const getTopTenUsers = cache(async () => {
  const student = await currentUser();

  if (!student) {
    return [];
  }

  return db
    .select({
      userId: userProgress.userId,
      userName: userProgress.userName,
      userImageSrc: userProgress.userImageSrc,
      points: userProgress.points,
    })
    .from(userProgress)
    .innerJoin(students, eq(students.userId, userProgress.userId))
    .where(
      student.className ? eq(students.className, student.className) : undefined,
    )
    .orderBy(desc(userProgress.points))
    .limit(10);
});

export const getIsAdmin = cache(async () => {
  const { userId } = await auth();

  if (!userId) {
    return false;
  }

  const isAdmin = await db.query.admin.findFirst({
    where: eq(admin.userId, userId),
  });

  return !!isAdmin;
});
