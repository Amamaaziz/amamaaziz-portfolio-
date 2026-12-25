import type { SkillCategory } from "@/types";

export interface AdminProfile {
  full_name: string;
  title: string;
  intro: string | null;
  bio: string | null;
  about_interests: string[];
  email: string | null;
  phone: string | null;
  location: string | null;
  avatar_url: string | null;
  resume_url: string | null;
  stats: { label: string; value: number; suffix?: string }[];
}

export interface AdminSkill {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: number;
  icon_url: string | null;
  is_visible: boolean;
  sort_order: number;
}

export interface AdminSocialLink {
  id: string;
  platform: string;
  url: string;
  is_visible: boolean;
  sort_order: number;
}
export interface AdminProject {
  id: string;
  slug: string;
  title: string;
  short_description: string | null;
  description: string | null;
  category: string | null;
  tech_stack: string[];
  thumbnail_url: string | null;
  images: string[];
  live_url: string | null;
  github_url: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
}

export interface AdminExperience {
  id: string;
  company: string;
  job_title: string;
  location: string | null;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  description: string | null;
  responsibilities: string[];
  technologies: string[];
  is_visible: boolean;
}

export interface AdminEducation {
  id: string;
  degree: string;
  institution: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  grade: string | null;
  achievements: string[];
  is_visible: boolean;
}

export interface AdminCertification {
  id: string;
  title: string;
  issuer: string;
  issue_date: string;
  credential_url: string | null;
  image_url: string | null;
  description: string | null;
  is_achievement: boolean;
  is_visible: boolean;
}

export interface AdminService {
  id: string;
  title: string;
  description: string | null;
  icon: string | null;
  cta_label: string | null;
  is_visible: boolean;
  sort_order: number;
}
export interface AdminSettings {
  site_title: string;
  site_description: string | null;
  logo_url: string | null;
  favicon_url: string | null;
  footer_text: string | null;
  theme_settings: { default_theme?: string } | null;
  seo_title: string | null;
  seo_description: string | null;
  seo_keywords: string[];
  og_image_url: string | null;
}

export interface AdminMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}