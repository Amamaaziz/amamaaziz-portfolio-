import { AdminPageTitle } from "@/components/admin/AdminPageTitle";
import { ProfileForm } from "@/components/admin/ProfileForm";
import { getAdminSingleton } from "@/services/admin-content";
import type { AdminProfile } from "@/types/admin";

export const metadata = { title: "Profile" };

export default async function ProfileAdminPage() {
  const profile = await getAdminSingleton<AdminProfile>("profile");
  return (
    <div className="max-w-2xl space-y-6">
      <AdminPageTitle title="Profile" description="Your name, title, introduction, and contact details." />
      <div className="rounded-card border border-line bg-surface p-6 shadow-soft sm:p-8">
        <ProfileForm initial={profile} />
      </div>
    </div>
  );
}