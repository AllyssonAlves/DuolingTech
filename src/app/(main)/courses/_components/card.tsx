import { cn } from "@/lib/utils";
import { Check, Lock } from "lucide-react";
import Image from "next/image";

type Props = {
  title: string;
  id: number;
  imageSrc: string;
  onClick: (id: number) => void;
  disabled?: boolean;
  active?: boolean;
  locked?: boolean;
};

export const Card = ({
  title,
  id,
  imageSrc,
  onClick,
  active,
  disabled,
  locked,
}: Props) => {
  return (
    <div
      onClick={locked ? undefined : () => onClick(id)}
      aria-disabled={locked}
      className={cn(
        `flex h-full min-h-[217px] min-w-0 flex-col items-center
      justify-between rounded-xl border-2 border-b-4 p-3 pb-6 lg:min-w-[200px]`,
        locked
          ? "cursor-not-allowed bg-neutral-100"
          : "cursor-pointer hover:bg-black/5 active:border-b-2",
        disabled && `pointer-events-none opacity-50`,
      )}
    >
      <div className="flex w-full items-center justify-end">
        {active && (
          <div className="flex items-center justify-center rounded-md bg-green-600 p-1.5">
            <Check className="h-4 w-4 stroke-[4] text-white" />
          </div>
        )}
        {locked && (
          <div className="flex items-center gap-x-1 text-xs font-bold text-neutral-500">
            <Lock className="h-4 w-4" />
            Bloqueado
          </div>
        )}
      </div>
      <Image
        src={imageSrc}
        alt={title}
        height={70}
        width={93.33}
        className={cn(
          "rounded-lg border object-cover drop-shadow-md",
          locked && "opacity-40 grayscale",
        )}
      />
      <p
        className={cn(
          "mt-3 text-center font-bold text-neutral-700",
          locked && "text-neutral-500",
        )}
      >
        {title}
      </p>
    </div>
  );
};
