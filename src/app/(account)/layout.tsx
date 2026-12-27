import Image from "next/image";
import Link from "next/link";

import { SITE_NAME } from "@/constants";

const AccountLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-[400px] flex-col justify-center px-5 py-10">
      <Link href="/" className="mb-10 flex items-center gap-x-3 self-center">
        <Image src="/mascot.svg" alt="" height={40} width={40} />
        <span className="text-2xl font-extrabold tracking-wide text-green-600">
          {SITE_NAME}
        </span>
      </Link>
      {children}
    </main>
  );
};

export default AccountLayout;
