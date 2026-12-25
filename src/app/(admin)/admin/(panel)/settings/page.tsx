import { AdminPageTitle } from "@/components/admin/AdminPageTitle";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { getAdminSingleton } from "@/services/admin-content";
import type { AdminSettings } from "@/types/admin";

export const metadata = { title: "Website settings" };

export default async function SettingsAdminPage() {
  const settings = await getAdminSingleton<AdminSettings>("settings");
  return (
    <div className="max-w-2xl space-y-6">
      <AdminPageTitle title="Website settings" description="Site name, description, footer, and default theme." />
      <div className="rounded-card border border-line bg-surface p-6 shadow-soft sm:p-8">
        <SettingsForm initial={settings} />
      </div>
    </div>
  );
}