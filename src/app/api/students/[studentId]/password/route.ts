import { getIsAdmin } from "@/db/queries";
import { getStudent, resetPassword } from "@/lib/students";
import { NextResponse } from "next/server";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ studentId: string }> },
) {
  if (!(await getIsAdmin())) {
    return NextResponse.json({ message: "Acesso negado" }, { status: 401 });
  }

  const { studentId } = await params;

  if (!(await getStudent(studentId))) {
    return NextResponse.json(
      { message: "Aluno não encontrado" },
      { status: 404 },
    );
  }

  return NextResponse.json({ password: await resetPassword(studentId) });
}
