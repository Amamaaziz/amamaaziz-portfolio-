import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code } from "lucide-react";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <SpotlightCard className="transition duration-300 hover:-translate-y-1.5">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-soft transition duration-300 hover:border-lavender hover:shadow-[0_18px_48px_-14px_rgb(112_82_160_/_0.3)]">
        <div className="relative grid h-48 place-items-center overflow-hidden bg-lavender-gradient">
          {project.thumbnailUrl ? (
            <Image
              src={project.thumbnailUrl}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <span className="font-display text-5xl text-white/90 transition duration-300 group-hover:scale-110">
              {project.title.charAt(0)}
            </span>
          )}
        </div>
        <div className="relative z-10 flex flex-1 flex-col p-6">
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="font-medium uppercase tracking-wider text-muted">{project.category}</span>
            {project.isFeatured && (
              <span className="rounded-full bg-lavender px-2.5 py-0.5 font-medium text-purple-dark">Featured</span>
            )}
          </div>
          <h3 className="font-display text-xl">
            <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 flex-1 text-sm text-muted">{project.shortDescription}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.slice(0, 4).map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
          <div className="relative z-10 mt-5 flex gap-4 text-sm">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-1 text-purple-deep hover:underline dark:text-lavender">
                Live demo <ArrowUpRight className="size-4" />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-1 text-muted hover:text-purple-deep dark:hover:text-lavender">
                <Code className="size-4" /> GitHub
              </a>
            )}
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}