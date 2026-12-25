import type { LucideIcon } from "lucide-react";

interface Props { label: string; value: number | string; hint?: string; icon: LucideIcon }

export function StatCard({ label, value, hint, icon: Icon }: Props) {
  return (
    <div className="rounded-card border border-line bg-surface p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">{label}</p>
        <span className="grid size-10 place-items-center rounded-xl bg-lavender-soft/60 text-purple-deep dark:bg-purple-dark dark:text-lavender">
          <Icon className="size-5" aria-hidden />
        </span>
      </div>
      <p className="mt-3 font-display text-4xl">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}