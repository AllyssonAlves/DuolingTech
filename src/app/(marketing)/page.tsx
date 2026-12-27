import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { SITE_NAME } from "@/constants";
import { getSignedInStudent } from "@/lib/auth";

export default async function Home() {
  const student = await getSignedInStudent();

  return (
    <div
      className="mx-auto flex w-full max-w-[988px] flex-1 flex-col 
    items-center justify-center gap-2 p-4 lg:flex-row"
    >
      <div
        className="relative mb-8 h-[240px]
       w-[240px] lg:mb-0 lg:h-[424px] lg:w-[424px]"
      >
        <Image
          src="/hero.svg"
          alt="Personagens do curso"
          fill
          loading="eager"
        />
      </div>
      <div className="flex flex-col items-center gap-y-8">
        <h1 className="max-w-[480px] text-center text-xl font-bold text-neutral-600 lg:text-3xl">
          Aprenda, pratique e domine a tecnologia com a {SITE_NAME}.
        </h1>
        <div className="flex w-full max-w-[330px] flex-col items-center gap-y-4">
          <Button size="lg" variant="secondary" className="w-full" asChild>
            <Link href="/learn">
              {student ? "Continuar aprendendo" : "Entrar"}
            </Link>
          </Button>
          {!student && (
            <p className="text-center text-sm text-muted-foreground">
              Use o e-mail da escola e a senha que o professor entregou.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
