import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { Timeline } from "@/components/ui/Timeline";
import { experienceToEntry } from "@/lib/timeline";
import { getExperience } from "@/services/portfolio";

export const metadata = { title: "Experience" };

export default async function ExperiencePage() {
  const experience = await getExperience();
  return (
    <>
      <PageHeader eyebrow="Experience" title="Where I've worked" description="Roles, responsibilities, and the technologies I used." />
      <Section>
        <Container className="max-w-3xl">
          <Timeline entries={experience.map(experienceToEntry)} />
        </Container>
      </Section>
    </>
  );
}