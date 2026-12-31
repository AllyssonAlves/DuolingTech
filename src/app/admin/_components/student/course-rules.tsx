import { useRecordContext } from "react-admin";
import { useFormContext, useWatch } from "react-hook-form";

type Access = {
  id: number;
  title: string;
  byClass: boolean;
};

const cell = {
  padding: "8px 12px",
  borderBottom: "1px solid rgba(128, 128, 128, 0.35)",
  textAlign: "left",
} as const;

// Exceptions for one student: the class decides unless something is set here
export const CourseRules = () => {
  const record = useRecordContext();
  const { setValue } = useFormContext();
  const rules: Record<string, string> = useWatch({ name: "courseRules" }) ?? {};
  const className = useWatch({ name: "className" });

  if (!record?.access) return null;

  if (record.isAdmin) return <p>Professor: todos os cursos estão liberados.</p>;

  const onChange = (id: number, rule: string) => {
    const { [id]: _, ...others } = rules;
    setValue("courseRules", rule ? { ...others, [id]: rule } : others, {
      shouldDirty: true,
    });
  };

  const classChanged = (className ?? null) !== (record.className ?? null);

  return (
    <section style={{ marginTop: 16 }}>
      <h3 style={{ margin: 0 }}>Cursos deste aluno</h3>
      <p style={{ margin: "4px 0 8px" }}>
        Normalmente vale o que está marcado para a turma. Mude aqui só se este
        aluno for uma exceção.
      </p>
      <table style={{ borderSpacing: 0 }}>
        <tbody>
          {(record.access as Access[]).map(({ id, title, byClass }) => (
            <tr key={id}>
              <th scope="row" style={{ ...cell, fontWeight: 400 }}>
                {title}
              </th>
              <td style={cell}>
                <select
                  aria-label={`Acesso a ${title}`}
                  value={rules[id] ?? ""}
                  onChange={(event) => onChange(id, event.target.value)}
                  style={{
                    font: "inherit",
                    color: "inherit",
                    background: "Canvas",
                    padding: "6px 8px",
                    borderRadius: 6,
                    border: "1px solid rgba(128, 128, 128, 0.6)",
                  }}
                >
                  <option value="">
                    {classChanged
                      ? "Igual à turma"
                      : `Igual à turma (${byClass ? "liberado" : "bloqueado"})`}
                  </option>
                  <option value="allow">Liberar para este aluno</option>
                  <option value="block">Bloquear para este aluno</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};
