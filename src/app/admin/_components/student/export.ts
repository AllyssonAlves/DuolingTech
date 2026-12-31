import type { RaRecord } from "react-admin";

import { downloadCsv } from "./download-csv";
import { statusLabel } from "./status";

type Course = { title: string; percentage: number };

// One line per student and one column per course
export const exportStudents = (records: RaRecord[]) => {
  const titles = [
    ...new Set(
      records.flatMap((r) => (r.courses as Course[]).map((c) => c.title)),
    ),
  ];

  downloadCsv("alunos", [
    [
      "Nome",
      "E-mail",
      "Turma",
      "Acesso",
      ...titles,
      "XP conquistado",
      "Último login",
    ],
    ...records.map((r) => [
      r.name,
      r.email,
      r.className ?? "",
      statusLabel(r.status),
      ...titles.map((title) => {
        const course = (r.courses as Course[]).find((c) => c.title === title);
        return course ? `${course.percentage}%` : "Não começou";
      }),
      String(r.points ?? 0),
      r.lastSignInAt
        ? new Date(r.lastSignInAt).toLocaleString("pt-BR")
        : "Nunca",
    ]),
  ]);
};
