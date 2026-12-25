import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { SkillCard } from "./SkillCard";
import type { Skill } from "@/types";

export function SkillsPreview({ skills }: { skills: Skill[] }) {
  if (skills.length === 0) return null;
  const top = [...skills].sort((a, b) => b.proficiency - a.proficiency).slice(0, 6);

  return (
    <Section id="skills">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="Tools I build with"
            description="A snapshot of the technologies I use most."
          />
        </Reveal>
        <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {top.map((s) => (
            <StaggerItem key={s.id}>
              <SkillCard skill={s} />
            </StaggerItem>
          ))}
        </StaggerGroup>
        <Reveal delay={0.15} className="mt-10">
          <ButtonLink href="/skills" variant="secondary">
            View all skills <ArrowRight className="size-4" />
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}
