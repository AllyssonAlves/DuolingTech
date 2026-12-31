import { useState } from "react";
import {
  CreateButton,
  Link,
  Title,
  TopToolbar,
  useGetList,
  useNotify,
  useRefresh,
} from "react-admin";

import { setClassCourse } from "../../data-provider";

type ClassRecord = {
  id: number;
  name: string;
  students: number;
  courseIds: number[];
};

const everything = (field: string) => ({
  pagination: { page: 1, perPage: 10_000 },
  sort: { field, order: "ASC" as const },
});

const cell = {
  padding: "10px 14px",
  borderBottom: "1px solid rgba(128, 128, 128, 0.35)",
  textAlign: "center",
} as const;

// One row per course, one column per class. Each box is saved when clicked
export const ClassList = () => {
  const notify = useNotify();
  const refresh = useRefresh();
  const classes = useGetList<ClassRecord>("classes", everything("name"));
  const courses = useGetList("courses", everything("id"));
  // Shows the new value while it is being saved
  const [saving, setSaving] = useState<Record<string, boolean>>({});

  const onToggle = async (
    { id, name }: ClassRecord,
    course: { id: number; title: string },
    allowed: boolean,
  ) => {
    const key = `${id}:${course.id}`;
    setSaving((current) => ({ ...current, [key]: allowed }));

    try {
      await setClassCourse(id, course.id, allowed);
      notify(
        `${course.title}: ${allowed ? "liberado" : "bloqueado"} para ${name}`,
        { type: "success" },
      );
      await classes.refetch();
    } catch {
      notify("Não foi possível salvar. Tente de novo", { type: "error" });
      refresh();
    } finally {
      setSaving(({ [key]: _, ...rest }) => rest);
    }
  };

  if (classes.isPending || courses.isPending) return null;

  if (classes.error || courses.error) {
    return (
      <p role="alert">
        Não foi possível carregar as turmas. Atualize a página.
      </p>
    );
  }

  return (
    <div style={{ padding: "8px" }}>
      <Title title="Turmas e cursos liberados" />
      <TopToolbar>
        <CreateButton label="Criar turma" />
      </TopToolbar>

      {classes.data.length === 0 ? (
        <p>
          Nenhuma turma ainda. Crie a primeira para escolher os cursos dela.
        </p>
      ) : (
        <>
          <p style={{ marginTop: 0 }}>
            Marque os cursos que cada turma pode fazer. O que não estiver
            marcado aparece com cadeado para o aluno. Para liberar ou bloquear
            um curso só para um aluno, edite o aluno.
          </p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderSpacing: 0 }}>
              <thead>
                <tr>
                  <th style={{ ...cell, textAlign: "left" }}>Curso</th>
                  {classes.data.map((c) => (
                    <th key={c.id} style={{ ...cell, minWidth: 120 }}>
                      <Link to={`/classes/${c.id}`}>{c.name}</Link>
                      <div style={{ fontWeight: 400, fontSize: 12 }}>
                        {c.students} {c.students === 1 ? "aluno" : "alunos"}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {courses.data.map((course) => (
                  <tr key={course.id}>
                    <th
                      scope="row"
                      style={{ ...cell, textAlign: "left", fontWeight: 400 }}
                    >
                      {course.title}
                    </th>
                    {classes.data.map((c) => {
                      const next = saving[`${c.id}:${course.id}`];

                      return (
                        <td key={c.id} style={cell}>
                          <input
                            type="checkbox"
                            aria-label={`${course.title} para ${c.name}`}
                            checked={next ?? c.courseIds.includes(course.id)}
                            disabled={next !== undefined}
                            onChange={(event) =>
                              onToggle(
                                c,
                                { id: course.id, title: course.title },
                                event.target.checked,
                              )
                            }
                            style={{ width: 20, height: 20, cursor: "pointer" }}
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};
