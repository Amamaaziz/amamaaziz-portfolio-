import { AdminPageTitle } from "@/components/admin/AdminPageTitle";
import { ServicesManager } from "@/components/admin/ServicesManager";
import { getAdminRows } from "@/services/admin-content";
import type { AdminService } from "@/types/admin";

export const metadata = { title: "Services" };

export default async function ServicesAdminPage() {
  const rows = await getAdminRows<AdminService>("services");
  return (
    <div className="space-y-6">
      <AdminPageTitle title="Services" description="Add, edit, hide, and reorder the services shown on your site." />
      <ServicesManager rows={rows} />
    </div>
  );
}