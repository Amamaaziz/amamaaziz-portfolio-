import { AdminPageTitle } from "@/components/admin/AdminPageTitle";
import { ResumeManager } from "@/components/admin/ResumeManager";
import { getAdminSingleton } from "@/services/admin-content";
import type { AdminProfile } from "@/types/admin";

export const metadata = { title: "Resume management" };

export default async function ResumePage() {
  const profile = await getAdminSingleton<AdminProfile>("profile");
  return (
    <div className="space-y-6">
      <AdminPageTitle
        title="Resume management"
        description="Upload, replace, or remove the resume PDF linked on your public portfolio."
      />
      <ResumeManager initialUrl={profile?.resume_url ?? null} hasProfile={profile !== null} />
    </div>
  );
}
