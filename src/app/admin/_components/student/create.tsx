import { useState } from "react";
import { Button, Title, useGetList, useNotify } from "react-admin";

import { parseStudentList } from "@/lib/student-input";
import { createStudents, CreatedStudent } from "../../data-provider";
import { downloadCsv } from "./download-csv";

const GROUP_SIZE = 5;

const fieldStyle = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  marginTop: 6,
  padding: "10px 12px",
  font: "inherit",
  color: "inherit",
  background: "transparent",
  border: "1px solid rgba(128, 128, 128, 0.6)",
  borderRadius: 6,
} as const;

const cellStyle = {
  padding: "8px 12px",
  borderBottom: "1px solid rgba(128, 128, 128, 0.35)",
  textAlign: "left",
} as const;

export const StudentCreate = () => {
  const notify = useNotify();
  const { data: classes = [] } = useGetList("classes", {
    pagination: { page: 1, perPage: 10_000 },
    sort: { field: "name", order: "ASC" },
  });
  const [className, setClassName] = useState("");
  const [text, setText] = useState("");
  const [done, setDone] = useState<number>();
  const [results, setResults] = useState<CreatedStudent[]>([]);

  const { students, problems } = parseStudentList(text);
  const pending = done !== undefined;
  const created = results.filter((r) => r.password);
  const failed = results.filter((r) => !r.password);

  const onSubmit = async () => {
    const all: CreatedStudent[] = [];
    setDone(0);
    setResults([]);

    for (let i = 0; i < students.length; i += GROUP_SIZE) {
      const group = students.slice(i, i + GROUP_SIZE);
      try {
        all.push(...(await createStudents(className, group)));
      } catch {
        // Keeps the passwords already created on the screen
        all.push(
          ...group.map(({ name, email }) => ({
            name,
            email,
            error: "Falha de conexão. Confira na lista antes de repetir",
          })),
        );
      }
      setResults([...all]);
      setDone(all.length);
    }

    const total = all.filter((r) => r.password).length;
    notify(`${total} de ${all.length} alunos cadastrados`, {
      type: total === all.length ? "success" : "warning",
    });
    setText("");
    setDone(undefined);
  };

  const onDownload = () =>
    downloadCsv(`senhas-${className || "alunos"}`, [
      ["Nome", "E-mail", "Turma", "Senha provisória"],
      ...created.map((r) => [r.name, r.email, className, r.password ?? ""]),
    ]);

  return (
    <div style={{ maxWidth: 820, padding: "24px 8px" }}>
      <Title title="Cadastrar alunos" />

      <label style={{ display: "block", maxWidth: 320, fontWeight: 600 }}>
        Turma
        <input
          value={className}
          onChange={(event) => setClassName(event.target.value)}
          placeholder="DDS 2027.1"
          maxLength={40}
          list="turmas"
          disabled={pending}
          style={fieldStyle}
        />
        <datalist id="turmas">
          {classes.map(({ id, name }) => (
            <option key={id} value={name} />
          ))}
        </datalist>
      </label>
      <p style={{ margin: "8px 0 0", opacity: 0.8 }}>
        Escolha uma turma que já existe. Uma turma nova começa com todos os
        cursos bloqueados: libere em Turmas.
      </p>

      <label style={{ display: "block", marginTop: 20, fontWeight: 600 }}>
        Alunos, um por linha
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={
            "Maria Souza; maria@escola.com\nJoão Lima; joao@escola.com"
          }
          rows={10}
          disabled={pending}
          style={{ ...fieldStyle, fontWeight: 400, resize: "vertical" }}
        />
      </label>
      <p style={{ margin: "8px 0 0", opacity: 0.8 }}>
        Nome e e-mail. Você pode colar direto de uma planilha. Nunca coloque a
        senha do Gmail do aluno aqui.
      </p>

      {problems.length > 0 && (
        <ul role="alert" style={{ color: "#dc2626", paddingLeft: 20 }}>
          {problems.map((p) => (
            <li key={p.line}>
              Linha {p.line}: {p.reason} ({p.text})
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: 16 }}>
        <Button
          variant="contained"
          size="medium"
          disabled={pending || !students.length || problems.length > 0}
          onClick={onSubmit}
          label={
            pending
              ? `Cadastrando ${done} de ${students.length}...`
              : `Cadastrar ${students.length || ""} ${students.length === 1 ? "aluno" : "alunos"}`
          }
        />
      </div>

      {results.length > 0 && (
        <section style={{ marginTop: 32 }}>
          {created.length > 0 && (
            <>
              <h2 style={{ fontSize: 20, margin: 0 }}>Senhas provisórias</h2>
              <p>
                <strong>Baixe agora:</strong> elas não aparecem de novo. Se
                perder alguma, abra o aluno e gere outra.
              </p>
              <Button
                variant="outlined"
                size="medium"
                disabled={pending}
                onClick={onDownload}
                label="Baixar senhas (CSV)"
              />
              <table style={{ width: "100%", marginTop: 16, borderSpacing: 0 }}>
                <thead>
                  <tr>
                    <th style={cellStyle}>Nome</th>
                    <th style={cellStyle}>E-mail</th>
                    <th style={cellStyle}>Senha provisória</th>
                  </tr>
                </thead>
                <tbody>
                  {created.map((r) => (
                    <tr key={r.email}>
                      <td style={cellStyle}>{r.name}</td>
                      <td style={cellStyle}>{r.email}</td>
                      <td style={{ ...cellStyle, fontFamily: "monospace" }}>
                        {r.password}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
          {failed.length > 0 && (
            <div role="alert">
              <h2 style={{ fontSize: 20 }}>Não foram cadastrados</h2>
              <ul style={{ paddingLeft: 20 }}>
                {failed.map((r) => (
                  <li key={r.email}>
                    {r.name} ({r.email}): {r.error}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
