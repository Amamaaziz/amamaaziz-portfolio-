import { AdminPageTitle } from "@/components/admin/AdminPageTitle";
import { SkillsManager } from "@/components/admin/SkillsManager";
import { getAdminRows } from "@/services/admin-content";
import type { AdminSkill } from "@/types/admin";

export const metadata = { title: "Skills" };

export default async function SkillsAdminPage() {
  const rows = await getAdminRows<AdminSkill>("skills");
  return (
    <div className="space-y-6">
      <AdminPageTitle title="Skills" description="Add, edit, hide, and reorder the skills shown on your site." />
      <SkillsManager rows={rows} />
    </div>
  );
}