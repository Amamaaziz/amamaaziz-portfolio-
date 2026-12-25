import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import type { Profile } from "@/types";

export function StatsGrid({ stats }: { stats: Profile["stats"] }) {
  if (stats.length === 0) return null;
  return (
    <StaggerGroup className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((s) => (
        <StaggerItem key={s.label}>
          <dl className="rounded-card border border-line bg-surface p-6 text-center shadow-soft transition hover:-translate-y-1 hover:border-lavender">
            <dd className="font-display text-4xl text-purple-deep dark:text-lavender">
              <AnimatedCounter value={s.value} suffix={s.suffix} />
            </dd>
            <dt className="mt-1 text-sm text-muted">{s.label}</dt>
          </dl>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
