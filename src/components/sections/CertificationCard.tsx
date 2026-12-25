import Image from "next/image";
import { Award, ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { formatMonthYear } from "@/lib/utils";
import type { Certification } from "@/types";

export function CertificationCard({ item }: { item: Certification }) {
  return (
    <SpotlightCard className="transition duration-300 hover:-translate-y-1.5">
      <article className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-soft transition duration-300 hover:border-lavender">
        <div className="relative grid h-40 place-items-center overflow-hidden bg-lavender-gradient">
          {item.imageUrl ? (
            <Image
              src={item.imageUrl}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <Award className="size-12 text-white/90 transition duration-300 group-hover:scale-110" aria-hidden />
          )}
        </div>
        <div className="relative z-10 flex flex-1 flex-col p-6">
          <p className="text-xs uppercase tracking-wider text-muted">
            {item.issuer} · {formatMonthYear(item.issueDate)}
          </p>
          <h3 className="mt-2 font-display text-lg">{item.title}</h3>
          <p className="mt-2 flex-1 text-sm text-muted">{item.description}</p>
          {item.credentialUrl && (
            <a
              href={item.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm text-purple-deep hover:underline dark:text-lavender"
            >
              View credential <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>
      </article>
    </SpotlightCard>
  );
}