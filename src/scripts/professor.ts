import "dotenv/config";
import { eq, like } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { createInterface } from "node:readline/promises";

import * as schema from "../db/schema";
import { createTemporaryPassword } from "../lib/passwords";
import { cleanEmail, cleanName } from "../lib/student-input";
import { createAdminClient } from "../lib/supabase-admin";

const { admin, challengeProgress, students, userProgress, userSubscription } =
  schema;

const sql = postgres(process.env.DATABASE_URL!, {
  prepare: false,
  ssl: "prefer",
  max: 1,
});
const db = drizzle(sql, { schema });

// Creates the teacher account, or a new temporary password if it exists.
const main = async () => {
  const supabase = createAdminClient();
  const terminal = createInterface({ input: process.stdin });
  const lines = terminal[Symbol.asyncIterator]();
  const ask = async (question: string) => {
    process.stdout.write(question);
    return (await lines.next()).value;
  };
  const email = cleanEmail(await ask("Seu e-mail: "));
  const name = cleanName(await ask("Seu nome completo: "));
  terminal.close();

  if (!email || !name) throw new Error("E-mail ou nome inválido.");

  const password = createTemporaryPassword();
  const existing = await db.query.students.findFirst({
    where: eq(students.email, email),
  });

  if (existing) {
    const isAdmin = await db.query.admin.findFirst({
      where: eq(admin.userId, existing.userId),
    });
    if (!isAdmin) throw new Error("Este e-mail já é de um aluno.");

    const { error } = await supabase.auth.admin.updateUserById(
      existing.userId,
      { password },
    );
    if (error) throw error;

    await db
      .update(students)
      .set({
        mustChangePassword: true,
        blocked: false,
        sessionsValidFrom: new Date(),
      })
      .where(eq(students.userId, existing.userId));
    console.log("\nEsta conta já existia. Criei uma senha provisória nova.");
  } else {
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (error) throw error;

    const userId = data.user.id;

    try {
      await db.transaction(async (tx) => {
        await tx.insert(students).values({ userId, name, email });

        // Accounts from the previous sign-in service start with "user_"
        const oldAdmins = await tx.query.admin.findMany({
          where: like(admin.userId, "user\\_%"),
        });

        if (oldAdmins.length === 1) {
          const oldId = oldAdmins[0].userId;
          await tx
            .update(userProgress)
            .set({ userId, userName: name, userImageSrc: "/mascot.svg" })
            .where(eq(userProgress.userId, oldId));
          await tx
            .update(challengeProgress)
            .set({ userId })
            .where(eq(challengeProgress.userId, oldId));
          await tx
            .update(userSubscription)
            .set({ userId })
            .where(eq(userSubscription.userId, oldId));
          await tx.update(admin).set({ userId }).where(eq(admin.userId, oldId));
          console.log("\nSeus pontos e o acesso de professor foram mantidos.");
        } else {
          await tx.insert(admin).values({ userId });
        }
      });
    } catch (cause) {
      await supabase.auth.admin.deleteUser(userId);
      throw cause;
    }
  }

  console.log(`\nE-mail: ${email}`);
  console.log(`Senha provisória: ${password}`);
  console.log("Entre no site e crie a sua senha.\n");
};

main()
  .catch((error) => {
    console.error("\nNão deu certo:", error?.message ?? error);
    process.exitCode = 1;
  })
  .finally(() => sql.end());
