"use client";

import { refilHearts } from "@/actions/user-progress";
import { createStripeUrl } from "@/actions/user-subscription";
import { Button } from "@/components/ui/button";
import { POINTS_TO_REFILL } from "@/constants";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
  hearts: number;
  points: number;
  hasActiveSubscription: boolean;
};

export const Items = ({ hearts, hasActiveSubscription, points }: Props) => {
  const [pending, setPending] = useState(false);

  const onRefilHearts = () => {
    if (pending || hearts === 5 || points < POINTS_TO_REFILL) {
      return;
    }

    setPending(true);
    refilHearts()
      .catch(() => toast.error("Algo deu errado. Tente de novo."))
      .finally(() => setPending(false));
  };

  const onUpgrade = () => {
    setPending(true);
    createStripeUrl()
      .then((response) => {
        if (response.data) {
          window.location.href = response.data;
        }
      })
      .catch(() => toast.error("Algo deu errado. Tente de novo."))
      .finally(() => setPending(false));
  };

  return (
    <ul className="w-full">
      <div className="flex w-full items-center gap-x-4 border-t-2 p-4">
        <Image src="/heart.svg" alt="" width={60} height={60} />
        <div className="flex-1">
          <p className="text-base font-bold text-neutral-700 lg:text-xl">
            Recuperar corações
          </p>
        </div>
        <Button
          disabled={pending || hearts === 5 || points < POINTS_TO_REFILL}
          onClick={onRefilHearts}
        >
          {hearts === 5 ? (
            "Cheio"
          ) : (
            <div className="flex items-center">
              <Image src="/points.svg" alt="Pontos" height={20} width={20} />
              <p>{POINTS_TO_REFILL}</p>
            </div>
          )}
        </Button>
      </div>
      <div className="flex w-full items-center gap-x-4 border-t-2 p-4 pt-8">
        <Image src="/unlimited.svg" alt="" height={60} width={60} />
        <div className="flex-1">
          <p className="text-base font-bold text-neutral-700 lg:text-xl">
            Corações ilimitados
          </p>
        </div>
        <Button disabled={pending} onClick={onUpgrade}>
          {hasActiveSubscription ? "Gerenciar" : "Assinar"}
        </Button>
      </div>
    </ul>
  );
};
