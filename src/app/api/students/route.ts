import { getIsAdmin } from "@/db/queries";
import { ensureClass } from "@/lib/classes";
import { cleanClassName, cleanEmail, cleanName } from "@/lib/student-input";
import { createStudent, CreatedStudent, getStudents } from "@/lib/students";
import { NextResponse } from "next/server";

const MAX_PER_REQUEST = 10;

const fail = (message: string, status: number) =>
  NextResponse.json({ message }, { status });

export async function GET() {
  if (!(await getIsAdmin())) return fail("Acesso negado", 401);

  return NextResponse.json(await getStudents());
}

// Receives a small group at a time; the page sends a long list in parts
export async function POST(req: Request) {
  if (!(await getIsAdmin())) return fail("Acesso negado", 401);

  const body = await req.json();
  const list: unknown = body.students;

  if (!Array.isArray(list) || !list.length || list.length > MAX_PER_REQUEST) {
    return fail(`Envie de 1 a ${MAX_PER_REQUEST} alunos por vez`, 400);
  }

  const className = await ensureClass(cleanClassName(body.className));
  const results: CreatedStudent[] = [];

  for (const item of list) {
    const name = cleanName(item?.name);
    const email = cleanEmail(item?.email);

    if (!name || !email) {
      results.push({
        name: String(item?.name ?? ""),
        email: String(item?.email ?? ""),
        error: name ? "E-mail inválido" : "Falta o nome",
      });
      continue;
    }

    try {
      results.push(await createStudent({ name, email }, className));
    } catch (error) {
      console.error("Student creation failed", error);
      results.push({
        name,
        email,
        error: "Não foi possível cadastrar. Tente de novo",
      });
    }
  }

  return NextResponse.json(results);
}
