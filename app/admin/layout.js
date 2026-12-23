import AdminShell from "@/components/admin/AdminShell";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminLayout({ children }) {
  const session = await getServerSession(authOptions);

  // Agar login nahi hai, to login page par bhej do
  if (
    session?.user?.role !== "admin" &&
    session?.user?.name !== "Eminabadi Admin"
  ) {
    redirect("/login");
  }

  return <AdminShell>{children}</AdminShell>;
}
