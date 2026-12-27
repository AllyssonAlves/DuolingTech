"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

import db from "@/db/drizzle";
import { students } from "@/db/schema";
import { getSignedInStudent } from "@/lib/auth";
import { MIN_PASSWORD_LENGTH } from "@/lib/passwords";
import { createAdminClient } from "@/lib/supabase-admin";
import { createSessionClient } from "@/lib/supabase-server";

export type FormState = { error?: string };

const BUSY =
  "Muita gente está entrando ao mesmo tempo. Espere um minuto e tente de novo.";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

type Client = Awaited<ReturnType<typeof createSessionClient>>;

// A whole class signs in together from the same network, so a refusal for
// excess of requests is retried a few times before it reaches the student
const signInWithRetry = async (
  client: Pick<Client, "auth">,
  email: string,
  password: string,
) => {
  for (let attempt = 1; ; attempt++) {
    const result = await client.auth.signInWithPassword({ email, password });
    if (result.error?.status !== 429 || attempt === 4) return result;
    await wait(attempt * 1000 + Math.random() * 1500);
  }
};

export const signIn = async (
  _state: FormState,
  formData: FormData,
): Promise<FormState> => {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) return { error: "Preencha o e-mail e a senha." };

  const supabase = await createSessionClient();
  const { data, error } = await signInWithRetry(supabase, email, password);

  if (error) {
    if (error.status === 429) return { error: BUSY };
    if (error.code === "invalid_credentials") {
      return { error: "E-mail ou senha incorretos." };
    }
    console.error("Sign-in failed", error.code, error.status);
    return {
      error: "Não foi possível entrar agora. Tente de novo em instantes.",
    };
  }

  const student = await db.query.students.findFirst({
    where: eq(students.userId, data.user.id),
  });

  if (!student || student.blocked) {
    await supabase.auth.signOut({ scope: "local" });
    return { error: "Seu acesso está bloqueado. Fale com o professor." };
  }

  redirect(student.mustChangePassword ? "/trocar-senha" : "/learn");
};

export const signOut = async () => {
  const supabase = await createSessionClient();
  await supabase.auth.signOut({ scope: "local" });

  redirect("/");
};

export const changePassword = async (
  _state: FormState,
  formData: FormData,
): Promise<FormState> => {
  const student = await getSignedInStudent();

  if (!student || student.blocked) redirect("/entrar");

  const current = String(formData.get("current") ?? "");
  const password = String(formData.get("password") ?? "");
  const confirmation = String(formData.get("confirmation") ?? "");

  if (password.length < MIN_PASSWORD_LENGTH) {
    return {
      error: `A nova senha precisa ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`,
    };
  }
  if (password !== confirmation) {
    return { error: "As duas senhas novas não são iguais." };
  }
  if (password === current) {
    return { error: "A nova senha precisa ser diferente da atual." };
  }

  // On the first access the student has just typed the temporary password
  if (!student.mustChangePassword) {
    const check = await signInWithRetry(
      createAdminClient(),
      student.email,
      current,
    );

    if (check.error) {
      return {
        error:
          check.error.status === 429 ? BUSY : "A senha atual está incorreta.",
      };
    }
  }

  const { error } = await createAdminClient().auth.admin.updateUserById(
    student.userId,
    { password },
  );

  if (error) {
    if (error.code === "weak_password") {
      return { error: "Essa senha é fácil de adivinhar. Escolha outra." };
    }
    console.error("Password change failed", error.code, error.status);
    return { error: "Não foi possível trocar a senha. Tente de novo." };
  }

  await db
    .update(students)
    .set({ mustChangePassword: false, sessionsValidFrom: new Date() })
    .where(eq(students.userId, student.userId));

  // Changing the password closes every session, so open a new one here
  const supabase = await createSessionClient();
  const { error: signInError } = await signInWithRetry(
    supabase,
    student.email,
    password,
  );

  redirect(signInError ? "/entrar" : "/learn");
};
