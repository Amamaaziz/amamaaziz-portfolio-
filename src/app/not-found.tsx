import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getSiteSettings } from "@/services/site";

export const metadata = { title: "Page not found" };

export default async function NotFound() {
  const { siteTitle, logoUrl } = await getSiteSettings();
  return (
    <>
      <Navbar siteName={siteTitle} logoUrl={logoUrl} />
      <main>
        <Section>
          <Container className="py-16 text-center">
            <p className="text-gradient font-display text-8xl">404</p>
            <h1 className="mt-4 font-display text-3xl">This page doesn&rsquo;t exist</h1>
            <p className="mx-auto mt-3 max-w-md text-muted">
              The link may be broken, or the page may have been moved.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <ButtonLink href="/">Back to home</ButtonLink>
              <ButtonLink href="/projects" variant="secondary">View projects</ButtonLink>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}