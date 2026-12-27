import { KeyRound, LogOut, Settings } from "lucide-react";
import Link from "next/link";

import { signOut } from "@/actions/session";
import { getIsAdmin } from "@/db/queries";
import { currentUser, displayName } from "@/lib/auth";

const itemStyle =
  "flex w-full items-center gap-x-3 rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-500 hover:bg-slate-100";

export const AccountMenu = async () => {
  const [student, isAdmin] = await Promise.all([currentUser(), getIsAdmin()]);

  if (!student) return null;

  return (
    <div className="border-t-2 py-4">
      <p className="truncate px-3 pb-2 font-bold text-neutral-700">
        {displayName(student.name)}
      </p>
      {isAdmin && (
        <Link href="/admin" className={itemStyle}>
          <Settings className="h-4 w-4" aria-hidden />
          Painel do professor
        </Link>
      )}
      <Link href="/trocar-senha" className={itemStyle}>
        <KeyRound className="h-4 w-4" aria-hidden />
        Trocar senha
      </Link>
      <form action={signOut}>
        <button type="submit" className={itemStyle}>
          <LogOut className="h-4 w-4" aria-hidden />
          Sair
        </button>
      </form>
    </div>
  );
};
