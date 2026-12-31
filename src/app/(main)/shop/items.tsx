"use client";

import { refilHearts } from "@/actions/user-progress";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
  hearts: number;
  balance: number;
  price: number;
};

export const Items = ({ hearts, balance, price }: Props) => {
  const [pending, setPending] = useState(false);
  const isFull = hearts === 5;
  const missing = price - balance;

  const onRefilHearts = () => {
    if (pending || isFull || missing > 0) return;

    setPending(true);
    refilHearts()
      // A soft refresh sometimes leaves the old numbers on the screen
      .then(() => window.location.reload())
      .catch(() => {
        toast.error("Algo deu errado. Tente de novo.");
        setPending(false);
      });
  };

  return (
    <div className="w-full">
      <p className="pb-4 text-center font-bold text-orange-500">
        Seu saldo: {balance.toLocaleString("pt-BR")} XP
      </p>
      <div className="flex w-full items-center gap-x-4 border-t-2 p-4">
        <Image src="/heart.svg" alt="" width={60} height={60} />
        <div className="flex-1">
          <p className="text-base font-bold text-neutral-700 lg:text-xl">
            Encher os corações
          </p>
          {!isFull && price === 0 && (
            <p className="text-sm text-muted-foreground">
              Grátis até você concluir a primeira atividade.
            </p>
          )}
          {!isFull && missing > 0 && (
            <p className="text-sm text-muted-foreground">
              Faltam {missing} XP. Você também pode refazer uma atividade
              concluída: cada acerto devolve um coração.
            </p>
          )}
        </div>
        <Button
          disabled={pending || isFull || missing > 0}
          onClick={onRefilHearts}
        >
          {isFull ? (
            "Cheio"
          ) : price === 0 ? (
            "Grátis"
          ) : (
            <div className="flex items-center">
              <Image src="/points.svg" alt="" height={20} width={20} />
              <p>{price} XP</p>
            </div>
          )}
        </Button>
      </div>
    </div>
  );
};
