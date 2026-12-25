import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { Timeline } from "@/components/ui/Timeline";
import { educationToEntry } from "@/lib/timeline";
import { getEducation } from "@/services/portfolio";

export const metadata = { title: "Education" };

export default async function EducationPage() {
  const education = await getEducation();
  return (
    <>
      <PageHeader eyebrow="Education" title="Academic background" description="Degrees, institutions, and accomplishments." />
      <Section>
        <Container className="max-w-3xl">
          <Timeline entries={education.map(educationToEntry)} />
        </Container>
      </Section>
    </>
  );
}