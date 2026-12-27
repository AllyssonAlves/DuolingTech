import { getIsAdmin } from "@/db/queries";
import { getStudent, resetProgress } from "@/lib/students";
import { NextResponse } from "next/server";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ studentId: string }> },
) {
  if (!(await getIsAdmin())) {
    return NextResponse.json({ message: "Acesso negado" }, { status: 401 });
  }

  const { studentId } = await params;
  await resetProgress(studentId);

  return NextResponse.json(await getStudent(studentId));
}
