import "dotenv/config";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as informatica from "../content/informatica-basica";
import * as carreira from "../content/planejamento-de-carreira";
import * as logica from "../content/logica-de-programacao";
import * as redes from "../content/redes-de-computadores";
import * as arquitetura from "../content/arquitetura-e-manutencao";
import * as ia from "../content/introducao-a-ia";
import * as web from "../content/programacao-web";
import * as qualidade from "../content/qualidade-e-teste";
import * as mobile from "../content/desenvolvimento-mobile";
import * as aps from "../content/analise-e-projeto";
import * as banco from "../content/banco-de-dados";
import * as design from "../content/design-de-interfaces";
import * as startups from "../content/gestao-de-startups";
import * as startups2 from "../content/gestao-de-startups-2";
import * as startups3 from "../content/gestao-de-startups-3";
import * as poo from "../content/programacao-orientada-a-objetos";
import { buildOptions } from "../content/shared";
import * as schema from "../db/schema";

const sql = postgres(process.env.DATABASE_URL!, {
  prepare: false,
  ssl: "prefer",
  max: 1,
});
const db = drizzle(sql, { schema });

// Usage: tsx curso.ts <name> [--atualizar]
const contents = {
  informatica,
  carreira,
  logica,
  redes,
  arquitetura,
  ia,
  web,
  aps,
  banco,
  design,
  startups,
  startups2,
  startups3,
  poo,
  qualidade,
  mobile,
};
const name = process.argv[2] as keyof typeof contents;

// Without options: adds the course if it is missing.
// With --atualizar: brings the course up to date with the content file. It only
// adds and reorders. Units, lessons and questions already saved keep their ids,
// so the progress of the students is never lost.
const update = process.argv.includes("--atualizar");

const main = async () => {
  if (!Object.hasOwn(contents, name)) {
    throw new Error(`Informe o curso: ${Object.keys(contents).join(" ou ")}.`);
  }

  const { course, units } = contents[name];

  const existing = await db.query.courses.findFirst({
    where: eq(schema.courses.title, course.title),
  });

  if (existing && !update) {
    console.log(`O curso "${course.title}" já existe. Nada foi alterado.`);
    console.log(`Para trazer o conteúdo novo: npm run db:${name}:atualizar`);
    return;
  }

  const added = { lessons: 0, questions: 0 };

  await db.transaction(async (tx) => {
    const courseId =
      existing?.id ??
      (await tx.insert(schema.courses).values(course).returning())[0].id;

    const savedUnits = await tx.query.units.findMany({
      where: eq(schema.units.courseId, courseId),
      with: { lessons: { with: { challenges: true } } },
    });

    let position = 0;

    for (const [u, unit] of units.entries()) {
      const unitData = {
        title: unit.title,
        description: unit.description,
        goal: unit.goal,
        order: u + 1,
      };
      const savedUnit = savedUnits.find((s) => s.title === unit.title);
      let unitId = savedUnit?.id;

      if (unitId) {
        await tx
          .update(schema.units)
          .set(unitData)
          .where(eq(schema.units.id, unitId));
      } else {
        const [created] = await tx
          .insert(schema.units)
          .values({ ...unitData, courseId })
          .returning();
        unitId = created.id;
      }

      for (const [l, lesson] of unit.lessons.entries()) {
        const lessonData = {
          title: lesson.title,
          summary: lesson.summary.join("\n"),
          order: l + 1,
        };
        const savedLesson = savedUnit?.lessons.find(
          (s) => s.title === lesson.title,
        );
        let lessonId = savedLesson?.id;

        if (lessonId) {
          await tx
            .update(schema.lessons)
            .set(lessonData)
            .where(eq(schema.lessons.id, lessonId));
        } else {
          const [created] = await tx
            .insert(schema.lessons)
            .values({ ...lessonData, unitId })
            .returning();
          lessonId = created.id;
          added.lessons++;
        }

        const saved = new Set(savedLesson?.challenges.map((c) => c.question));
        const missing = lesson.questions
          .map((question, q) => ({ question, order: q + 1 }))
          .filter(({ question }) => !saved.has(question.question));

        if (missing.length === 0) continue;

        const created = await tx
          .insert(schema.challenges)
          .values(
            missing.map(({ question, order }) => ({
              lessonId: lessonId!,
              type: question.type,
              question: question.question,
              order,
            })),
          )
          .returning();
        added.questions += created.length;

        await tx.insert(schema.challengeOptions).values(
          missing.flatMap(({ question, order }) => {
            // 0, 2, 1, 1, 0, 2... avoids an obvious pattern
            const slot = [0, 2, 1, 1, 0, 2, 2, 1, 0][position++ % 9];
            const challengeId = created.find((c) => c.order === order)!.id;

            return buildOptions(question, slot).map((o) => ({
              ...o,
              challengeId,
            }));
          }),
        );
      }

      // Lessons created in the admin area stay, after the ones from the file
      const extra = (savedUnit?.lessons ?? []).filter(
        (s) => !unit.lessons.some((lesson) => lesson.title === s.title),
      );
      for (const [e, lesson] of extra.entries()) {
        await tx
          .update(schema.lessons)
          .set({ order: unit.lessons.length + e + 1 })
          .where(eq(schema.lessons.id, lesson.id));
      }
    }
  });

  console.log(
    `Curso "${course.title}" ${existing ? "atualizado" : "criado"} com sucesso.`,
  );
  console.log(
    `Entraram ${added.lessons} atividades e ${added.questions} questões.${existing ? " O progresso dos alunos foi mantido." : ""}`,
  );
};

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => sql.end());
