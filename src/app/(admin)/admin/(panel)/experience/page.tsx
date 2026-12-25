import { AdminPageTitle } from "@/components/admin/AdminPageTitle";
import { ExperienceManager } from "@/components/admin/ExperienceManager";
import { getAdminRows } from "@/services/admin-content";
import type { AdminExperience } from "@/types/admin";

export const metadata = { title: "Experience" };

export default async function ExperienceAdminPage() {
  const rows = await getAdminRows<AdminExperience>("experience");
  return (
    <div className="space-y-6">
      <AdminPageTitle title="Experience" description="Your work history, shown as a timeline." />
      <ExperienceManager rows={rows} />
    </div>
  );
}