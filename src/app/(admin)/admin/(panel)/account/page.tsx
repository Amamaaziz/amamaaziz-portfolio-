import { connection } from "next/server";
import { redirect } from "next/navigation";
import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";
import { getAdminSession } from "@/lib/auth";
import { formatDateTimeUTC } from "@/lib/utils";

export const metadata = { title: "Admin profile" };

export default async function AccountPage() {
  await connection();
  const { user, isAdmin } = await getAdminSession();
  if (!user || !isAdmin) redirect("/admin/login");

  const rows: [string, string][] = [
    ["Email", user.email ?? "-"],
    ["Role", "Administrator"],
    ["Account created", formatDateTimeUTC(user.created_at)],
    ["Last sign-in", user.last_sign_in_at ? formatDateTimeUTC(user.last_sign_in_at) : "-"],
  ];

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="font-display text-3xl">Admin profile</h1>
        <p className="mt-1 text-muted">Your administrator account and security settings.</p>
      </div>
      <dl className="divide-y divide-[var(--border)] rounded-card border border-line bg-surface shadow-soft">
        {rows.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-1 p-5 sm:flex-row sm:justify-between">
            <dt className="text-sm text-muted">{k}</dt>
            <dd className="text-sm font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <ChangePasswordForm />
    </div>
  );
}