import { connection } from "next/server";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "./AdminShell";
import { NotAuthorized } from "./NotAuthorized";

export async function AdminGate({ children }: { children: React.ReactNode }) {
  // Explicitly defer auth/cookie/Date.now() checks to request time under Cache Components.
  await connection();
  const { user, isAdmin } = await getAdminSession();
  if (!user) redirect("/admin/login");
  if (!isAdmin) return <NotAuthorized email={user.email} />;
  return <AdminShell email={user.email ?? ""}>{children}</AdminShell>;
}