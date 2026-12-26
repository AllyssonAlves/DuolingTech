import { getIsAdmin } from "@/db/queries";
import { redirect } from "next/navigation";

import { AdminClient } from "./client";

const AdminPage = async () => {
  const isAdmin = await getIsAdmin();

  if (!isAdmin) {
    redirect("/");
  }

  return <AdminClient />;
};

export default AdminPage;
