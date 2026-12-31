import { SITE_NAME } from "@/constants";
import { FeedWrapper } from "@/components/feed-wrapper";
import { StickyWrapper } from "@/components/sticky-wrapper";
import { UserProgress } from "@/components/user-progress";
import {
  getRefillPrice,
  getUserProgress,
  getUserSubscription,
} from "@/db/queries";
import Image from "next/image";
import { redirect } from "next/navigation";
import React from "react";
import { Items } from "./items";
import { Quests } from "@/components/quests";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Loja`,
  description: "Troque seu XP por corações.",
};

const ShopPage = async () => {
  const userProgressData = getUserProgress();
  const userSubscriptionData = getUserSubscription();

  const [userProgress, userSubscription, price] = await Promise.all([
    userProgressData,
    userSubscriptionData,
    getRefillPrice(),
  ]);

  if (!userProgress || !userProgress.activeCourse) {
    redirect("/courses");
  }

  const isPro = !!userSubscription?.isActive;
  const balance = Math.max(userProgress.points - userProgress.spent, 0);

  return (
    <div className="flex flex-row-reverse gap-[48px] px-6">
      <StickyWrapper>
        <UserProgress
          activeCourse={userProgress.activeCourse}
          hearts={userProgress.hearts}
          points={userProgress.points}
          hasActiveSubscription={isPro}
        />
        <Quests points={userProgress.points} />
      </StickyWrapper>
      <FeedWrapper>
        <div className="flex w-full flex-col items-center">
          <Image src="/shop.svg" alt="Loja" height={90} width={90} />
          <h1 className="my-6 text-center text-2xl font-bold text-neutral-800">
            Loja
          </h1>
          <p className="mb-6 text-center text-lg text-muted-foreground">
            Troque seu XP por corações. Gastar aqui não diminui suas missões nem
            sua posição no ranking.
          </p>
          <Items hearts={userProgress.hearts} balance={balance} price={price} />
        </div>
      </FeedWrapper>
    </div>
  );
};

export default ShopPage;
