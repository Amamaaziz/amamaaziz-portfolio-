import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/types";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <Section id="featured">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Featured projects"
            description="A few things I'm proud of."
          />
        </Reveal>
        <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <StaggerItem key={p.id} className="h-full">
              <ProjectCard project={p} />
            </StaggerItem>
          ))}
        </StaggerGroup>
        <Reveal delay={0.15} className="mt-10">
          <ButtonLink href="/projects">
            View all projects <ArrowRight className="size-4" />
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}
