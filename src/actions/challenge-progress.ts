"use server";

import { POINTS_PER_ANSWER } from "@/constants";
import db from "@/db/drizzle";
import {
  canAnswerChallenge,
  getUserProgress,
  getUserSubscription,
} from "@/db/queries";
import { challengeProgress, challenges, userProgress } from "@/db/schema";
import { auth } from "@/lib/auth";
import { and, eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export const upsertChallengeProgress = async (challengeId: number) => {
  const { userId } = await auth();

  if (!userId) throw new Error("UnAuthorized");

  const currectUserProgress = await getUserProgress();
  const userSubscription = await getUserSubscription();

  if (!currectUserProgress) throw new Error("User Progress not Found");

  const challenge = await db.query.challenges.findFirst({
    where: eq(challenges.id, challengeId),
  });

  if (!challenge) throw new Error("challenge not Found");

  if (!(await canAnswerChallenge(challengeId))) return { error: "locked" };

  const lessonId = challenge.lessonId;

  const existingChallengeProgress = await db.query.challengeProgress.findFirst({
    where: and(
      eq(challengeProgress.userId, userId),
      eq(challengeProgress.challengeId, challengeId),
    ),
  });

  const isPractise = !!existingChallengeProgress;

  if (
    currectUserProgress.hearts === 0 &&
    !isPractise &&
    !userSubscription?.isActive
  ) {
    return { error: "hearts" };
  }

  if (isPractise) {
    await db
      .update(challengeProgress)
      .set({
        completed: true,
      })
      .where(eq(challengeProgress.id, existingChallengeProgress.id));

    await db
      .update(userProgress)
      .set({
        // Doing it again gives a heart back, but no new XP
        hearts: sql`least(${userProgress.hearts} + 1, 5)`,
      })
      .where(eq(userProgress.userId, userId));

    revalidatePath("/learn");
    revalidatePath("/lesson");
    revalidatePath("/quests");
    revalidatePath("leaderboard");
    revalidatePath(`/lesson/${lessonId}`);
    return;
  }

  await db.insert(challengeProgress).values({
    challengeId,
    userId,
    completed: true,
  });

  await db
    .update(userProgress)
    .set({
      points: sql`${userProgress.points} + ${POINTS_PER_ANSWER}`,
    })
    .where(eq(userProgress.userId, userId));

  revalidatePath("/learn");
  revalidatePath("/lesson");
  revalidatePath("/quests");
  revalidatePath("leaderboard");
  revalidatePath(`/lesson/${lessonId}`);
};
