import { AdminPageTitle } from "@/components/admin/AdminPageTitle";
import { SocialLinksManager } from "@/components/admin/SocialLinksManager";
import { getAdminRows } from "@/services/admin-content";
import type { AdminSocialLink } from "@/types/admin";

export const metadata = { title: "Social links" };

export default async function SocialAdminPage() {
  const rows = await getAdminRows<AdminSocialLink>("social_links");
  return (
    <div className="space-y-6">
      <AdminPageTitle title="Social links" description="Links shown in the hero, contact page, and footer." />
      <SocialLinksManager rows={rows} />
    </div>
  );
}