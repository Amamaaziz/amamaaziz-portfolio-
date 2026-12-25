import type { SkillCategory } from "@/types";

export const SKILL_CATEGORY_LABELS: Record<SkillCategory, string> = {
  frontend: "Frontend Development",
  backend: "Backend Development",
  database: "Database Management",
  languages: "Programming Languages",
  tools: "Tools & Technologies",
  other: "Other Professional Skills",
};
// Must match the icons ServiceCard knows how to draw.
export const SERVICE_ICON_NAMES = [
  "Monitor", "Layers", "Server", "ShoppingCart", "Gauge", "Wrench", "Sparkles",
] as const;