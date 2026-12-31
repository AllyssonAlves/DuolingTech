import { getIsAdmin } from "@/db/queries";
import { deleteClass, getClass, isNameTaken, updateClass } from "@/lib/classes";
import { cleanClassName, cleanIds } from "@/lib/student-input";
import { NextResponse } from "next/server";

type Context = { params: Promise<{ classId: string }> };

const fail = (message: string, status: number) =>
  NextResponse.json({ message }, { status });

const find = async ({ params }: Context) =>
  getClass(Number((await params).classId));

export async function GET(_req: Request, context: Context) {
  if (!(await getIsAdmin())) return fail("Acesso negado", 401);

  const found = await find(context);

  return found ? NextResponse.json(found) : fail("Turma não encontrada", 404);
}

export async function PUT(req: Request, context: Context) {
  if (!(await getIsAdmin())) return fail("Acesso negado", 401);

  const found = await find(context);
  if (!found) return fail("Turma não encontrada", 404);

  const body = await req.json();
  const name = cleanClassName(body.name);

  if (!name) return fail("Informe o nome da turma", 400);
  if (await isNameTaken(name, found.id)) {
    return fail("Já existe uma turma com este nome", 409);
  }

  return NextResponse.json(
    await updateClass(found.id, found.name, name, cleanIds(body.courseIds)),
  );
}

export async function DELETE(_req: Request, context: Context) {
  if (!(await getIsAdmin())) return fail("Acesso negado", 401);

  const found = await find(context);
  if (!found) return fail("Turma não encontrada", 404);

  if (found.students > 0) {
    return fail("Esta turma tem alunos. Mude-os de turma antes", 409);
  }

  await deleteClass(found.id);

  return NextResponse.json(found);
}
