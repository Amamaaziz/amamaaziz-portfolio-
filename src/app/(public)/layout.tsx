import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { getSiteSettings } from "@/services/site";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const { siteTitle, logoUrl } = await getSiteSettings();
  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <Navbar siteName={siteTitle} logoUrl={logoUrl} />
      <main>{children}</main>
      <Footer />
    </>
  );
}