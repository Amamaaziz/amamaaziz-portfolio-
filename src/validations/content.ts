import { z } from "zod";
import { isStorageUrl } from "@/lib/storage";
import { SERVICE_ICON_NAMES } from "@/lib/constants";
const text = (max: number) => z.string().trim().max(max, `Maximum ${max} characters`);
const required = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required`).max(max, `Maximum ${max} characters`);

const optionalEmail = z
  .string()
  .trim()
  .max(254)
  .refine((v) => v === "" || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v), "Enter a valid email address");

const optionalStorageUrl = (bucket: string) =>
  z
    .string()
    .trim()
    .refine((v) => v === "" || isStorageUrl(v, bucket), "Upload a valid file from storage");

export const profileSchema = z.object({
  full_name: required("Name", 120),
  title: required("Professional title", 160),
  intro: text(500),
  email: optionalEmail,
  phone: text(40),
  location: text(120),
  avatar_url: optionalStorageUrl("avatars"),
});

export const aboutSchema = z.object({
  bio: text(5000),
  about_interests: z.array(z.string().trim().min(1).max(40)).max(20, "Maximum 20 interests"),
  stats: z
    .array(
      z.object({
        label: required("Label", 40),
        value: z.number({ message: "Enter a number" }).min(0, "Must be 0 or more").max(1_000_000),
        suffix: text(8),
      })
    )
    .max(8, "Maximum 8 statistics"),
});

export const socialLinkSchema = z.object({
  platform: required("Platform", 40),
  url: z
    .string()
    .trim()
    .min(1, "URL is required")
    .max(500)
    .regex(/^(https?:\/\/|mailto:)\S+$/i, "Must start with http://, https:// or mailto:"),
  is_visible: z.boolean(),
});

export const SKILL_CATEGORIES = ["frontend", "backend", "database", "languages", "tools", "other"] as const;

export const skillSchema = z.object({
  name: required("Skill name", 60),
  category: z.enum(SKILL_CATEGORIES, { message: "Choose a category" }),
  proficiency: z
    .number({ message: "Enter a number from 0 to 100" })
    .int("Use a whole number")
    .min(0, "Minimum is 0")
    .max(100, "Maximum is 100"),
  icon_url: optionalStorageUrl("site-assets"),
  is_visible: z.boolean(),
});

export type ProfileInput = z.infer<typeof profileSchema>;
export type AboutInput = z.infer<typeof aboutSchema>;
export type SocialLinkInput = z.infer<typeof socialLinkSchema>;
export type SkillInput = z.infer<typeof skillSchema>;
// ---------- Part 5B ----------
const tagText = z.string().trim().min(1).max(40);
const lineText = z.string().trim().min(1).max(300);

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === "" || /^https?:\/\/\S+$/i.test(v), "Must start with http:// or https://");

const dateField = (label: string) =>
  z.string().min(1, `${label} is required`).regex(/^\d{4}-\d{2}-\d{2}$/, "Use a valid date");

const optionalDate = z
  .string()
  .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Use a valid date");

const endAfterStart = (v: { start_date: string; end_date: string }) =>
  !v.end_date || v.end_date >= v.start_date;
const noEndWhenCurrent = (v: { end_date: string; is_current: boolean }) =>
  !(v.is_current && v.end_date);

export const projectSchema = z.object({
  title: required("Title", 120),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .max(80)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens"),
  short_description: text(300),
  description: text(10000),
  category: text(60),
  tech_stack: z.array(tagText).max(20, "Maximum 20 technologies"),
  thumbnail_url: optionalStorageUrl("project-images"),
  images: z
    .array(z.string().trim().refine((v) => isStorageUrl(v, "project-images"), "Invalid image link"))
    .max(10, "Maximum 10 gallery images"),
  live_url: optionalUrl,
  github_url: optionalUrl,
  is_featured: z.boolean(),
  is_published: z.boolean(),
});

export const experienceSchema = z
  .object({
    company: required("Company", 120),
    job_title: required("Job title", 120),
    location: text(120),
    start_date: dateField("Start date"),
    end_date: optionalDate,
    is_current: z.boolean(),
    description: text(3000),
    responsibilities: z.array(lineText).max(20, "Maximum 20 items"),
    technologies: z.array(tagText).max(30, "Maximum 30 technologies"),
  })
  .refine(endAfterStart, { message: "End date can't be before the start date", path: ["end_date"] })
  .refine(noEndWhenCurrent, { message: "Clear the end date if this is current", path: ["end_date"] });

export const educationSchema = z
  .object({
    degree: required("Degree", 160),
    institution: required("Institution", 160),
    start_date: dateField("Start date"),
    end_date: optionalDate,
    is_current: z.boolean(),
    grade: text(60),
    achievements: z.array(lineText).max(20, "Maximum 20 items"),
  })
  .refine(endAfterStart, { message: "End date can't be before the start date", path: ["end_date"] })
  .refine(noEndWhenCurrent, { message: "Clear the end date if this is current", path: ["end_date"] });

export const certificationSchema = z.object({
  title: required("Title", 160),
  issuer: required("Issuing organization", 120),
  issue_date: dateField("Issue date"),
  credential_url: optionalUrl,
  image_url: optionalStorageUrl("certificates"),
  description: text(1000),
  is_achievement: z.boolean(),
});

export const serviceSchema = z.object({
  title: required("Title", 80),
  description: text(500),
  icon: z.enum(SERVICE_ICON_NAMES, { message: "Choose an icon" }),
  cta_label: text(40),
});

export type ProjectInput = z.infer<typeof projectSchema>;
export type ExperienceInput = z.infer<typeof experienceSchema>;
export type EducationInput = z.infer<typeof educationSchema>;
export type CertificationInput = z.infer<typeof certificationSchema>;
export type ServiceInput = z.infer<typeof serviceSchema>;
// ---------- Part 5C ----------
export const THEME_CHOICES = ["system", "light", "dark"] as const;

export const settingsSchema = z.object({
  site_title: required("Website title", 80),
  site_description: text(300),
  logo_url: optionalStorageUrl("site-assets"),
  favicon_url: optionalStorageUrl("site-assets"),
  footer_text: text(500),
  theme_settings: z.object({
    default_theme: z.enum(THEME_CHOICES, { message: "Choose a theme" }),
  }),
});

export const seoSchema = z.object({
  seo_title: text(70),
  seo_description: text(160),
  seo_keywords: z.array(tagText).max(15, "Maximum 15 keywords"),
  og_image_url: optionalStorageUrl("site-assets"),
});

export type SettingsInput = z.infer<typeof settingsSchema>;
export type SeoInput = z.infer<typeof seoSchema>;