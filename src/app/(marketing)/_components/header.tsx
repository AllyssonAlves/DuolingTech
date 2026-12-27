import Image from "next/image";
import Link from "next/link";

import { signOut } from "@/actions/session";
import { Button } from "@/components/ui/button";
import { SITE_NAME } from "@/constants";
import { getSignedInStudent } from "@/lib/auth";

export const Header = async () => {
  const student = await getSignedInStudent();

  return (
    <header className="h-20 w-full border-b-2 border-slate-200 px-4">
      <div className="mx-auto flex h-full items-center justify-between lg:max-w-screen-lg">
        <Link href="/" className="flex items-center gap-x-3 pl-4">
          <Image src="/mascot.svg" alt="" height={40} width={40} />
          <span className="text-2xl font-extrabold tracking-wide text-green-600">
            {SITE_NAME}
          </span>
        </Link>
        {student && (
          <form action={signOut}>
            <Button type="submit" size="lg" variant="ghost">
              Sair
            </Button>
          </form>
        )}
      </div>
    </header>
  );
};
