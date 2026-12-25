import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { SkillCard } from "@/components/sections/SkillCard";
import { SKILL_CATEGORY_LABELS } from "@/lib/constants";
import { getSkills } from "@/services/portfolio";
import type { SkillCategory } from "@/types";

export const metadata = { title: "Skills" };

export default async function SkillsPage() {
  const skills = await getSkills();
  const groups = (Object.keys(SKILL_CATEGORY_LABELS) as SkillCategory[])
    .map((category) => ({ category, items: skills.filter((s) => s.category === category) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <PageHeader eyebrow="Skills & expertise" title="What I work with" description="Technologies and strengths, grouped by area." />
      <Section>
        <Container className="space-y-14">
          {groups.length === 0 ? (
            <p className="text-muted">No skills added yet.</p>
          ) : (
            groups.map((g) => (
              <div key={g.category}>
                <Reveal>
                  <h2 className="font-display text-2xl">{SKILL_CATEGORY_LABELS[g.category]}</h2>
                </Reveal>
                <StaggerGroup className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {g.items.map((s) => (
                    <StaggerItem key={s.id}>
                      <SkillCard skill={s} />
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            ))
          )}
        </Container>
      </Section>
    </>
  );
}
