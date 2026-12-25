import { AdminPageTitle } from "@/components/admin/AdminPageTitle";
import { SeoForm } from "@/components/admin/SeoForm";
import { getAdminSingleton } from "@/services/admin-content";
import type { AdminSettings } from "@/types/admin";

export const metadata = { title: "SEO settings" };

export default async function SeoAdminPage() {
  const settings = await getAdminSingleton<AdminSettings>("seo");
  return (
    <div className="max-w-2xl space-y-6">
      <AdminPageTitle title="SEO settings" description="How your site appears in search results and when shared." />
      <div className="rounded-card border border-line bg-surface p-6 shadow-soft sm:p-8">
        <SeoForm initial={settings} />
      </div>
    </div>
  );
}