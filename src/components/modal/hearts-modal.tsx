"use client";

import { useHeartsModal } from "@/store/use-hearts-modal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "../ui/button";

export const HeartsModal = () => {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const { isOpen, close } = useHeartsModal();

  useEffect(() => setIsClient(true), []);

  const onClick = () => {
    close();
    router.push("/shop");
  };

  if (!isClient) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-5">
            <Image src="/mascot_bad.svg" alt="Mascote" height={80} width={80} />
          </div>
          <DialogTitle className="text-center text-2xl font-bold">
            Seus corações acabaram!
          </DialogTitle>
          <DialogDescription className="text-center text-base">
            Refaça uma atividade que você já concluiu: cada acerto devolve um
            coração. Ou troque XP por corações na loja.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <div className="flex w-full flex-col gap-y-4">
            <Button
              variant="primary"
              className="w-full"
              size="lg"
              onClick={onClick}
            >
              Ir para a loja
            </Button>
            <Button
              variant="primaryOutline"
              className="w-full"
              size="lg"
              onClick={close}
            >
              Agora não
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
