import { AdminPageTitle } from "@/components/admin/AdminPageTitle";
import { ProjectsManager } from "@/components/admin/ProjectsManager";
import { getAdminRows } from "@/services/admin-content";
import type { AdminProject } from "@/types/admin";

export const metadata = { title: "Projects" };

export default async function ProjectsAdminPage() {
  const rows = await getAdminRows<AdminProject>("projects");
  return (
    <div className="space-y-6">
      <AdminPageTitle title="Projects" description="Add, edit, publish, feature, and reorder your projects." />
      <ProjectsManager rows={rows} />
    </div>
  );
}