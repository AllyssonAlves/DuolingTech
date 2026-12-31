"use server";

import db from "@/db/drizzle";
import {
  canAnswerChallenge,
  canOpenCourse,
  getCourseById,
  getRefillPrice,
  getUserProgress,
  getUserSubscription,
} from "@/db/queries";
import { challengeProgress, challenges, userProgress } from "@/db/schema";
import { auth, currentUser, displayName } from "@/lib/auth";
import { and, eq, lt, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export const upsertUserProgress = async (courseId: number) => {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId || !user) throw new Error("UnAuthorized");

  const course = await getCourseById(courseId);

  if (!course) throw new Error("Course not found");

  if (!(await canOpenCourse(courseId))) return { error: "locked" };

  if (!course.units.length || !course.units[0].lessons.length) {
    throw new Error("Course is empty");
  }

  const existingUserProgress = await getUserProgress();

  if (existingUserProgress) {
    await db
      .update(userProgress)
      .set({
        activeCourseId: courseId,
        userName: displayName(user.name),
      })
      .where(eq(userProgress.userId, userId));

    revalidatePath("/courses");
    revalidatePath("/learn");
    return;
  }

  await db.insert(userProgress).values({
    userId,
    activeCourseId: courseId,
    userName: displayName(user.name),
  });

  revalidatePath("/courses");
  revalidatePath("/learn");
};

export const reduceHearts = async (challengeId: number) => {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("UnAuthorized");
  }

  const currentUserProgress = await getUserProgress();
  const userSubscription = await getUserSubscription();

  const challenge = await db.query.challenges.findFirst({
    where: eq(challenges.id, challengeId),
  });

  if (!challenge) {
    throw new Error("Challenge Not Found");
  }

  if (!(await canAnswerChallenge(challengeId))) return { error: "locked" };

  const lessonId = challenge.id;

  const existingChallengeProgress = await db.query.challengeProgress.findFirst({
    where: and(
      eq(challengeProgress.userId, userId),
      eq(challengeProgress.challengeId, challengeId),
    ),
  });

  const isPractice = !!existingChallengeProgress;

  if (isPractice) {
    return { error: "practice" };
  }

  if (!currentUserProgress) {
    throw new Error("User Progress not found");
  }

  if (userSubscription?.isActive) {
    return { error: "subscription" };
  }

  if (currentUserProgress.hearts === 0) {
    return { error: "hearts" };
  }

  await db
    .update(userProgress)
    .set({
      hearts: Math.max(currentUserProgress.hearts - 1, 0),
    })
    .where(eq(userProgress.userId, userId));

  revalidatePath("/shop");
  revalidatePath("/learn");
  revalidatePath("/quests");
  revalidatePath("leaderboard");
  revalidatePath(`/lesson/${lessonId}`);
};

export const refilHearts = async () => {
  const currentUserProgress = await getUserProgress();

  if (!currentUserProgress) {
    throw new Error("User progress not found");
  }

  if (currentUserProgress.hearts === 5) {
    throw new Error("Hearts are already full");
  }

  const price = await getRefillPrice();

  // The balance is checked again here, so a double click never pays twice
  const [paid] = await db
    .update(userProgress)
    .set({
      hearts: 5,
      spent: sql`${userProgress.spent} + ${price}`,
    })
    .where(
      and(
        eq(userProgress.userId, currentUserProgress.userId),
        lt(userProgress.hearts, 5),
        price
          ? sql`${userProgress.points} - ${userProgress.spent} >= ${price}`
          : undefined,
      ),
    )
    .returning({ userId: userProgress.userId });

  if (!paid) throw new Error("Not Enough points");

  revalidatePath("/shop");
  revalidatePath("/learn");
  revalidatePath("/quests");
  revalidatePath("/leaderboard");
};
