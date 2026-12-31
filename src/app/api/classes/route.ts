import { getIsAdmin } from "@/db/queries";
import { createClass, getClasses, isNameTaken } from "@/lib/classes";
import { cleanClassName, cleanIds } from "@/lib/student-input";
import { NextResponse } from "next/server";

const fail = (message: string, status: number) =>
  NextResponse.json({ message }, { status });

export async function GET() {
  if (!(await getIsAdmin())) return fail("Acesso negado", 401);

  return NextResponse.json(await getClasses());
}

export async function POST(req: Request) {
  if (!(await getIsAdmin())) return fail("Acesso negado", 401);

  const body = await req.json();
  const name = cleanClassName(body.name);

  if (!name) return fail("Informe o nome da turma", 400);
  if (await isNameTaken(name)) {
    return fail("Já existe uma turma com este nome", 409);
  }

  return NextResponse.json(await createClass(name, cleanIds(body.courseIds)));
}
