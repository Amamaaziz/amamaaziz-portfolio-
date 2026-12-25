import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Tag } from "@/components/ui/Tag";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { getProjectBySlug, getProjects } from "@/services/portfolio";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  return {
    title: project?.title ?? "Project not found",
    description: project?.shortDescription,
    openGraph: project?.thumbnailUrl ? { images: [project.thumbnailUrl] } : undefined,
  };
}

async function ProjectContent({ params }: { params: Params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const all = await getProjects();
  const related = all
    .filter(
      (p) =>
        p.id !== project.id &&
        (p.category === project.category ||
          p.techStack.some((t) => project.techStack.includes(t)))
    )
    .slice(0, 3);

  return (
    <>
      <section className="border-b border-line">
        <Container className="py-14 sm:py-20">
          <Link href="/projects" className="inline-flex items-center gap-1 text-sm text-muted hover:text-purple-deep dark:hover:text-lavender">
            <ArrowLeft className="size-4" /> All projects
          </Link>
          <p className="mt-6 text-sm font-medium uppercase tracking-widest text-purple-deep dark:text-lavender">
            {project.category}
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{project.shortDescription}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            {project.liveUrl && (
              <ButtonLink href={project.liveUrl}>Live demo <ArrowUpRight className="size-4" /></ButtonLink>
            )}
            {project.githubUrl && (
              <ButtonLink href={project.githubUrl} variant="secondary">View source</ButtonLink>
            )}
          </div>
        </Container>
      </section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div>
            <ProjectGallery
              title={project.title}
              thumbnailUrl={project.thumbnailUrl}
              images={project.images}
            />
            <h2 className="mt-10 font-display text-2xl">About this project</h2>
            <p className="mt-4 whitespace-pre-line text-lg leading-relaxed">{project.description}</p>
          </div>
          <aside className="h-fit rounded-card border border-line bg-surface p-6 shadow-soft">
            <h2 className="font-display text-lg">Tech stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
          </aside>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section className="pt-0">
          <Container>
            <SectionHeading title="Related projects" />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <ProjectCard key={p.id} project={p} />)}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}

export default function ProjectPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<Container className="py-24 text-muted">Loading project…</Container>}>
      <ProjectContent params={params} />
    </Suspense>
  );
}