import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectsExplorer } from "@/components/sections/ProjectsExplorer";
import { getProjects } from "@/services/portfolio";

export const metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHeader eyebrow="Portfolio" title="Projects" description="Search or filter to explore my work." />
      <Section>
        <Container><ProjectsExplorer projects={projects} /></Container>
      </Section>
    </>
  );
}