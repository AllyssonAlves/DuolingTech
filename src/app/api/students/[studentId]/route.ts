import { getIsAdmin } from "@/db/queries";
import {
  cleanClassName,
  cleanCourseRules,
  cleanEmail,
  cleanName,
} from "@/lib/student-input";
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
  const name = cleanName(body.name);
  const email = cleanEmail(body.email);
  const blocked = body.status === "blocked";

  if (!name) return fail("Informe um nome com até 80 letras", 400);
  if (!email) return fail("Informe um e-mail válido", 400);
  if (blocked && student.isAdmin) {
    return fail("Contas de administrador não podem ser bloqueadas", 403);
  }
  if (student.enrolled) {
    if (!isWholeNumber(body.points, 0, 1_000_000)) {
      return fail("Os pontos devem ser um número inteiro, de 0 para cima", 400);
    }
    if (!isWholeNumber(body.hearts, 0, 5)) {
      return fail("Os corações devem ser de 0 a 5", 400);
    }
  }

  try {
    await updateStudent(studentId, {
      name,
      email,
      className: cleanClassName(body.className),
      blocked,
      courseRules: cleanCourseRules(body.courseRules),
      ...(student.enrolled && { points: body.points, hearts: body.hearts }),
    });
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      (error.code === "email_exists" || error.code === "23505")
    ) {
      return fail("Este e-mail já é de outra conta", 409);
    }
    throw error;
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
