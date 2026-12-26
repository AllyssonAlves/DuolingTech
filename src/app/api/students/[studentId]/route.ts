import { getIsAdmin } from "@/db/queries";
import {
  deleteStudent,
  getStudent,
  hasSubscription,
  updateStudent,
} from "@/lib/students";
import { NextResponse } from "next/server";

type Context = { params: Promise<{ studentId: string }> };

const fail = (message: string, status: number) =>
  NextResponse.json({ message }, { status });

const isWholeNumber = (value: unknown, min: number, max: number) =>
  Number.isInteger(value) && Number(value) >= min && Number(value) <= max;

export async function GET(_req: Request, { params }: Context) {
  if (!(await getIsAdmin())) return fail("Acesso negado", 401);

  const student = await getStudent((await params).studentId);

  return student
    ? NextResponse.json(student)
    : fail("Aluno não encontrado", 404);
}

export async function PUT(req: Request, { params }: Context) {
  if (!(await getIsAdmin())) return fail("Acesso negado", 401);

  const { studentId } = await params;
  const student = await getStudent(studentId);
  if (!student) return fail("Aluno não encontrado", 404);

  const body = await req.json();
  const name = typeof body.name === "string" ? body.name.trim() : "";

  if (!name || name.length > 80) {
    return fail("Informe um nome com até 80 letras", 400);
  }

  if (!student.enrolled) {
    await updateStudent(studentId, { name });
  } else {
    if (!isWholeNumber(body.points, 0, 1_000_000)) {
      return fail("Os pontos devem ser um número inteiro, de 0 para cima", 400);
    }
    if (!isWholeNumber(body.hearts, 0, 5)) {
      return fail("Os corações devem ser de 0 a 5", 400);
    }
    await updateStudent(studentId, {
      name,
      points: body.points,
      hearts: body.hearts,
    });
  }

  return NextResponse.json(await getStudent(studentId));
}

export async function DELETE(_req: Request, { params }: Context) {
  if (!(await getIsAdmin())) return fail("Acesso negado", 401);

  const { studentId } = await params;
  const student = await getStudent(studentId);
  if (!student) return fail("Aluno não encontrado", 404);

  if (student.isAdmin) {
    return fail("Contas de administrador não podem ser excluídas aqui", 403);
  }

  if (await hasSubscription(studentId)) {
    return fail(
      "Este aluno tem assinatura Pro. Cancele-a no Stripe antes",
      409,
    );
  }

  await deleteStudent(studentId);

  return NextResponse.json(student);
}
