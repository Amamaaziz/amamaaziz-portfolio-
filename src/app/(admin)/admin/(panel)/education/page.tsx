import { AdminPageTitle } from "@/components/admin/AdminPageTitle";
import { EducationManager } from "@/components/admin/EducationManager";
import { getAdminRows } from "@/services/admin-content";
import type { AdminEducation } from "@/types/admin";

export const metadata = { title: "Education" };

export default async function EducationAdminPage() {
  const rows = await getAdminRows<AdminEducation>("education");
  return (
    <div className="space-y-6">
      <AdminPageTitle title="Education" description="Degrees and academic accomplishments." />
      <EducationManager rows={rows} />
    </div>
  );
}