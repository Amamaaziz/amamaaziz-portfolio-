import { FileDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Tag } from "@/components/ui/Tag";
import { Timeline } from "@/components/ui/Timeline";
import { Reveal } from "@/components/motion/Reveal";
import { StatsGrid } from "@/components/sections/StatsGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { educationToEntry, experienceToEntry } from "@/lib/timeline";
import { getEducation, getExperience, getProfile } from "@/services/portfolio";

export const metadata = { title: "About" };

export default async function AboutPage() {
  const [profile, experience, education] = await Promise.all([
    getProfile(), getExperience(), getEducation(),
  ]);

  const journey = [
    ...experience.map((e) => ({ sort: e.startDate, entry: experienceToEntry(e) })),
    ...education.map((e) => ({ sort: e.startDate, entry: educationToEntry(e) })),
  ]
    .sort((a, b) => b.sort.localeCompare(a.sort))
    .map((x) => x.entry);

  const bioParagraphs = profile.bio.split("\n\n").filter((p) => p.trim() !== "");

  return (
    <>
      <PageHeader eyebrow="About me" title={profile.fullName} description={profile.title} />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="space-y-5 text-lg leading-relaxed">
            {bioParagraphs.length > 0 ? (
              bioParagraphs.map((p, i) => <p key={i}>{p}</p>)
            ) : (
              <p className="text-muted">Biography coming soon.</p>
            )}
            <div className="flex flex-wrap gap-4 pt-4">
              <ButtonLink href="/contact">Let&rsquo;s Connect</ButtonLink>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-medium transition hover:border-lavender hover:text-purple-deep dark:hover:text-lavender"
                >
                  <FileDown className="size-4" aria-hidden /> Download resume
                </a>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="h-fit rounded-card border border-line bg-surface p-6 shadow-soft">
            <h2 className="font-display text-xl">Interests</h2>
            {profile.interests.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.interests.map((i) => <Tag key={i}>{i}</Tag>)}
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted">No interests listed yet.</p>
            )}
            {(profile.location || profile.email) && (
              <dl className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
                {profile.location && (
                  <div><dt className="inline text-muted">Location: </dt><dd className="inline">{profile.location}</dd></div>
                )}
                {profile.email && (
                  <div><dt className="inline text-muted">Email: </dt><dd className="inline">{profile.email}</dd></div>
                )}
              </dl>
            )}
          </Reveal>
        </Container>
      </Section>

      {profile.stats.length > 0 && (
        <Section className="pt-0">
          <Container><StatsGrid stats={profile.stats} /></Container>
        </Section>
      )}

      <Section>
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Journey" title="Career timeline" description="Work and education, newest first." />
          </Reveal>
          <div className="mt-12 max-w-3xl"><Timeline entries={journey} /></div>
          <div className="mt-12 flex flex-wrap gap-4">
            <ButtonLink href="/education" variant="secondary">Education</ButtonLink>
            <ButtonLink href="/certifications" variant="secondary">Certifications &amp; achievements</ButtonLink>
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
