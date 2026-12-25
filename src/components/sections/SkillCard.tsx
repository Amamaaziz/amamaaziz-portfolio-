import Image from "next/image";
import { SKILL_CATEGORY_LABELS } from "@/lib/constants";
import { AnimatedProgress } from "@/components/motion/AnimatedProgress";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import type { Skill } from "@/types";

export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <SpotlightCard className="transition duration-300 hover:-translate-y-1">
      <div className="relative h-full rounded-card border border-line bg-surface p-6 shadow-soft transition duration-300 hover:border-lavender">
        <div className="relative z-10 flex items-center gap-3">
          <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-lavender-soft/60 font-display text-lg text-purple-deep dark:bg-purple-dark dark:text-lavender">
            {skill.iconUrl ? (
              <Image
                src={skill.iconUrl}
                alt=""
                fill
                sizes="40px"
                className="object-contain p-1.5"
                unoptimized={skill.iconUrl.endsWith(".svg")}
              />
            ) : (
              skill.name.charAt(0)
            )}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-medium">{skill.name}</h3>
            <p className="text-xs text-muted">{SKILL_CATEGORY_LABELS[skill.category]}</p>
          </div>
          <span className="text-sm font-medium text-muted">{skill.proficiency}%</span>
        </div>
        <div className="relative z-10">
          <AnimatedProgress value={skill.proficiency} label={`${skill.name} proficiency`} />
        </div>
      </div>
    </SpotlightCard>
  );
}