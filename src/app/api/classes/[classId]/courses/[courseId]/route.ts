import { getCourseById, getIsAdmin } from "@/db/queries";
import { getClass, setClassCourse } from "@/lib/classes";
import { NextResponse } from "next/server";

type Context = { params: Promise<{ classId: string; courseId: string }> };

const fail = (message: string, status: number) =>
  NextResponse.json({ message }, { status });

// Opens or locks one course for one class
export async function PUT(req: Request, { params }: Context) {
  if (!(await getIsAdmin())) return fail("Acesso negado", 401);

  const { classId, courseId } = await params;
  const { allowed } = await req.json();

  if (typeof allowed !== "boolean") return fail("Pedido inválido", 400);

  const [found, course] = await Promise.all([
    getClass(Number(classId)),
    getCourseById(Number(courseId)),
  ]);
  if (!found || !course) return fail("Turma ou curso não encontrado", 404);

  await setClassCourse(found.id, course.id, allowed);

  return NextResponse.json({ allowed });
}
