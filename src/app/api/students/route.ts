import { getIsAdmin } from "@/db/queries";
import { getStudents } from "@/lib/students";
import { NextResponse } from "next/server";

export async function GET() {
  if (!(await getIsAdmin())) {
    return NextResponse.json({ message: "Acesso negado" }, { status: 401 });
  }

  return NextResponse.json(await getStudents());
}
