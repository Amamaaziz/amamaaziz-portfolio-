import { AdminPageTitle } from "@/components/admin/AdminPageTitle";
import { CertificationsManager } from "@/components/admin/CertificationsManager";
import { getAdminRows } from "@/services/admin-content";
import type { AdminCertification } from "@/types/admin";

export const metadata = { title: "Certifications" };

export default async function CertificationsAdminPage() {
  const rows = await getAdminRows<AdminCertification>("certifications");
  return (
    <div className="space-y-6">
      <AdminPageTitle
        title="Certifications & achievements"
        description="Add, edit, hide, and upload images for your certificates and achievements."
      />
      <CertificationsManager rows={rows} />
    </div>
  );
}
