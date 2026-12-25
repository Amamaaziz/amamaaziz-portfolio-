"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { Tag } from "./Tag";

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description?: string;
  bullets?: string[];
  tags?: string[];
  current?: boolean;
}

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const containerRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 60%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  if (entries.length === 0) {
    return <p className="text-muted">No entries added yet.</p>;
  }

  return (
    <ol ref={containerRef} className="relative ml-3 border-l-2 border-lavender-soft/60 dark:border-purple-dark">
      <motion.span
        aria-hidden
        style={{ scaleY, transformOrigin: "top" }}
        className="pointer-events-none absolute -left-[2px] bottom-0 top-0 w-[2px] bg-lavender-gradient"
      />
      {entries.map((e, i) => (
        <motion.li
          key={e.id}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: Math.min(i * 0.06, 0.25), ease: [0.22, 1, 0.36, 1] }}
          className="relative pb-12 pl-8 last:pb-0"
        >
          <span
            aria-hidden
            className={cn(
              "absolute -left-[9px] top-1.5 size-4 rounded-full border-4 border-[var(--bg)]",
              e.current ? "bg-purple-deep ring-4 ring-lavender/35" : "bg-lavender"
            )}
          />
          <p className="text-xs font-medium uppercase tracking-wider text-purple-deep dark:text-lavender">
            {e.period}
          </p>
          <h3 className="mt-1 font-display text-xl">{e.title}</h3>
          <p className="text-sm text-muted">{e.subtitle}</p>
          {e.description && <p className="mt-3 text-sm leading-relaxed">{e.description}</p>}
          {e.bullets && e.bullets.length > 0 && (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
              {e.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          )}
          {e.tags && e.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {e.tags.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
          )}
        </motion.li>
      ))}
    </ol>
  );
}
