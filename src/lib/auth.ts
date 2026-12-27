import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { cache } from "react";

import db from "@/db/drizzle";
import { students } from "@/db/schema";
import { createSessionClient } from "./supabase-server";

// Whoever is signed in, even if blocked or still on the temporary password.
// Reading the row on every request makes blocking and deleting take effect at once.
export const getSignedInStudent = cache(async () => {
  const supabase = await createSessionClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  if (!claims?.sub) return null;

  const student = await db.query.students.findFirst({
    where: eq(students.userId, claims.sub),
  });

  if (!student) return null;

  const validFrom = Math.floor(student.sessionsValidFrom.getTime() / 1000);

  return claims.iat >= validFrom ? student : null;
});

// Null unless the person can really use the site
export const currentUser = async () => {
  const student = await getSignedInStudent();

  return student && !student.blocked && !student.mustChangePassword
    ? student
    : null;
};

export const auth = async () => ({
  userId: (await currentUser())?.userId ?? null,
});

// For pages: sends the person to where they can solve what is missing
export const requireStudent = async () => {
  const student = await getSignedInStudent();

  if (!student || student.blocked) redirect("/entrar");
  if (student.mustChangePassword) redirect("/trocar-senha");

  return student;
};

// "Maria Clara de Souza" appears to classmates as "Maria Souza"
export const displayName = (name: string) => {
  const parts = name.trim().split(/\s+/);

  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1]}` : parts[0];
};
