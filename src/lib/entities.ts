import type { z } from "zod";
import {
  aboutSchema, certificationSchema, educationSchema, experienceSchema,
  profileSchema, projectSchema, seoSchema, serviceSchema, settingsSchema,
  skillSchema, socialLinkSchema,
} from "@/validations/content";

export interface EntityConfig {
  table: string;
  tags: readonly string[];       // public cache tags refreshed after a change
  label: string;                 // singular, for messages
  schema: z.ZodType;
  singleton?: boolean;           // one-row tables (profile, settings)
  orderable?: boolean;           // has sort_order and arrow controls
  toggles?: readonly string[];   // boolean columns that may be flipped from the table
  order?: readonly string[];     // admin list ordering; a "-" prefix means descending
  files?: readonly string[];     // columns holding uploaded file URLs (cleaned up automatically)
}

export const ENTITIES = {
  profile: {
    table: "profiles", tags: ["profile"], label: "profile",
    schema: profileSchema, singleton: true, files: ["avatar_url"],
  },
  about: {
    table: "profiles", tags: ["profile"], label: "about section",
    schema: aboutSchema, singleton: true,
  },
  social_links: {
    table: "social_links", tags: ["social_links"], label: "social link",
    schema: socialLinkSchema, orderable: true, toggles: ["is_visible"],
    order: ["sort_order", "platform"],
  },
  skills: {
    table: "skills", tags: ["skills"], label: "skill",
    schema: skillSchema, orderable: true, toggles: ["is_visible"],
    order: ["sort_order", "name"], files: ["icon_url"],
  },
  projects: {
    table: "projects", tags: ["projects"], label: "project",
    schema: projectSchema, orderable: true, toggles: ["is_featured", "is_published"],
    order: ["sort_order", "title"], files: ["thumbnail_url", "images"],
  },
  experience: {
    table: "experience", tags: ["experience"], label: "experience entry",
    schema: experienceSchema, toggles: ["is_visible"], order: ["-start_date"],
  },
  education: {
    table: "education", tags: ["education"], label: "education entry",
    schema: educationSchema, toggles: ["is_visible"], order: ["-start_date"],
  },
  certifications: {
    table: "certifications", tags: ["certifications"], label: "certification",
    schema: certificationSchema, toggles: ["is_visible"], order: ["-issue_date"],
    files: ["image_url"],
  },
  services: {
    table: "services", tags: ["services"], label: "service",
    schema: serviceSchema, orderable: true, toggles: ["is_visible"],
    order: ["sort_order", "title"],
  },
  settings: {
    table: "website_settings", tags: ["website_settings"], label: "website settings",
    schema: settingsSchema, singleton: true, files: ["logo_url", "favicon_url"],
  },
  seo: {
    table: "website_settings", tags: ["website_settings"], label: "SEO settings",
    schema: seoSchema, singleton: true, files: ["og_image_url"],
  },
} satisfies Record<string, EntityConfig>;

export type EntityKey = keyof typeof ENTITIES;

export const isEntityKey = (k: string): k is EntityKey =>
  Object.prototype.hasOwnProperty.call(ENTITIES, k);