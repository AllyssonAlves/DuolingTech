import { getIsAdmin } from "@/db/queries";
import { requireStudent } from "@/lib/auth";
import { redirect } from "next/navigation";

import { AdminClient } from "./client";

const AdminPage = async () => {
  await requireStudent();
  const isAdmin = await getIsAdmin();

  if (!isAdmin) {
    redirect("/");
  }

  return <AdminClient />;
};

export default AdminPage;
