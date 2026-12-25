import { formatRange } from "@/lib/utils";
import type { TimelineEntry } from "@/components/ui/Timeline";
import type { Experience, Education } from "@/types";

export const experienceToEntry = (e: Experience): TimelineEntry => ({
  id: `exp-${e.id}`,
  period: formatRange(e.startDate, e.endDate, e.isCurrent),
  title: e.jobTitle,
  subtitle: [e.company, e.location].filter(Boolean).join(" · "),
  description: e.description,
  bullets: e.responsibilities,
  tags: e.technologies,
  current: e.isCurrent,
});

export const educationToEntry = (e: Education): TimelineEntry => ({
  id: `edu-${e.id}`,
  period: formatRange(e.startDate, e.endDate, e.isCurrent),
  title: e.degree,
  subtitle: e.institution,
  description: e.grade ?? undefined,
  bullets: e.achievements,
  current: e.isCurrent,
});