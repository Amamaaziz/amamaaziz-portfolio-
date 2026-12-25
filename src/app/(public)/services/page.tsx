import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getServices } from "@/services/portfolio";

export const metadata = { title: "Services" };

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHeader eyebrow="Services" title="How I can help" description="End-to-end web development, from idea to launch and beyond." />
      <Section>
        <Container>
          {services.length === 0 ? (
            <p className="text-muted">No services listed yet.</p>
          ) : (
            <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <StaggerItem key={s.id} className="h-full">
                  <ServiceCard service={s} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </Container>
      </Section>
      <CtaBanner />
    </>
  );
}
