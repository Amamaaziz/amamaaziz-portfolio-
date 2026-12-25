import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { CertificationCard } from "@/components/sections/CertificationCard";
import { getCertifications } from "@/services/portfolio";

export const metadata = { title: "Certifications & Achievements" };

export default async function CertificationsPage() {
  const items = await getCertifications();
  const certificates = items.filter((i) => !i.isAchievement);
  const achievements = items.filter((i) => i.isAchievement);

  return (
    <>
      <PageHeader eyebrow="Credentials" title="Certifications & achievements" />
      <Section>
        <Container className="space-y-14">
          {items.length === 0 && <p className="text-muted">No certifications or achievements added yet.</p>}
          {certificates.length > 0 && (
            <div>
              <Reveal>
                <h2 className="font-display text-2xl">Certifications</h2>
              </Reveal>
              <StaggerGroup className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {certificates.map((c) => (
                  <StaggerItem key={c.id} className="h-full">
                    <CertificationCard item={c} />
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          )}
          {achievements.length > 0 && (
            <div>
              <Reveal>
                <h2 className="font-display text-2xl">Achievements</h2>
              </Reveal>
              <StaggerGroup className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {achievements.map((c) => (
                  <StaggerItem key={c.id} className="h-full">
                    <CertificationCard item={c} />
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
