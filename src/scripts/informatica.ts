import "dotenv/config";
import { count, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import { buildOptions, course, units } from "../content/informatica-basica";
import * as schema from "../db/schema";

const sql = postgres(process.env.DATABASE_URL!, {
  prepare: false,
  ssl: "prefer",
  max: 1,
});
const db = drizzle(sql, { schema });

// Without options: adds the course if it is missing.
// With --atualizar: replaces its units and questions, unless a student has
// already answered something, because that would erase their progress.
const update = process.argv.includes("--atualizar");

const main = async () => {
  const existing = await db.query.courses.findFirst({
    where: eq(schema.courses.title, course.title),
  });

  if (existing && !update) {
    console.log(`O curso "${course.title}" já existe. Nada foi alterado.`);
    console.log("Para trocar o conteúdo: npm run db:informatica:atualizar");
    return;
  }

  await db.transaction(async (tx) => {
    let courseId = existing?.id;

    if (courseId) {
      const [{ answers }] = await tx
        .select({ answers: count() })
        .from(schema.challengeProgress)
        .innerJoin(
          schema.challenges,
          eq(schema.challenges.id, schema.challengeProgress.challengeId),
        )
        .innerJoin(
          schema.lessons,
          eq(schema.lessons.id, schema.challenges.lessonId),
        )
        .innerJoin(schema.units, eq(schema.units.id, schema.lessons.unitId))
        .where(eq(schema.units.courseId, courseId));

      if (answers > 0) {
        throw new Error(
          `Atualização cancelada: já existem ${answers} respostas de alunos neste curso. Nada foi alterado.`,
        );
      }

      await tx.delete(schema.units).where(eq(schema.units.courseId, courseId));
    } else {
      const [created] = await tx
        .insert(schema.courses)
        .values(course)
        .returning();
      courseId = created.id;
    }

    let position = 0;

    for (const [u, unit] of units.entries()) {
      const [{ id: unitId }] = await tx
        .insert(schema.units)
        .values({
          courseId,
          title: unit.title,
          description: unit.description,
          order: u + 1,
        })
        .returning();

      for (const [l, lesson] of unit.lessons.entries()) {
        const [{ id: lessonId }] = await tx
          .insert(schema.lessons)
          .values({ unitId, title: lesson.title, order: l + 1 })
          .returning();

        for (const [q, question] of lesson.questions.entries()) {
          const [{ id: challengeId }] = await tx
            .insert(schema.challenges)
            .values({
              lessonId,
              type: question.type,
              question: question.question,
              order: q + 1,
            })
            .returning();

          // 0, 2, 1, 1, 0, 2... avoids an obvious pattern
          const slot = [0, 2, 1, 1, 0, 2, 2, 1, 0][position++ % 9];

          await tx
            .insert(schema.challengeOptions)
            .values(
              buildOptions(question, slot).map((o) => ({ ...o, challengeId })),
            );
        }
      }
    }
  });

  console.log(
    `Curso "${course.title}" ${existing ? "atualizado" : "criado"} com sucesso.`,
  );
};

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => sql.end());
