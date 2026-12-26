import "dotenv/config";
import { eq } from "drizzle-orm";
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

// Adds the course without touching anything else. Safe to run again.
const main = async () => {
  const existing = await db.query.courses.findFirst({
    where: eq(schema.courses.title, course.title),
  });

  if (existing) {
    console.log(`O curso "${course.title}" já existe. Nada foi alterado.`);
    return;
  }

  await db.transaction(async (tx) => {
    const [{ id: courseId }] = await tx
      .insert(schema.courses)
      .values(course)
      .returning();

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

  console.log(`Curso "${course.title}" criado com sucesso.`);
};

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => sql.end());
