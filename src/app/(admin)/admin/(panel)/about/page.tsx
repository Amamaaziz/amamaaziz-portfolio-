import { AdminPageTitle } from "@/components/admin/AdminPageTitle";
import { AboutForm } from "@/components/admin/AboutForm";
import { getAdminSingleton } from "@/services/admin-content";
import type { AdminProfile } from "@/types/admin";

export const metadata = { title: "About me" };

export default async function AboutAdminPage() {
  const profile = await getAdminSingleton<AdminProfile>("about");
  return (
    <div className="max-w-2xl space-y-6">
      <AdminPageTitle title="About me" description="Biography, interests, and the animated statistics on your About page." />
      <div className="rounded-card border border-line bg-surface p-6 shadow-soft sm:p-8">
        <AboutForm initial={profile} />
      </div>
    </div>
  );
}