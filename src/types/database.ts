import type { SkillCategory } from "@/types";

export interface ProfileRow {
  id: string;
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

export interface SocialLinkRow { id: string; platform: string; url: string }

export interface SkillRow {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: number;
  icon_url: string | null;
}

export interface ProjectRow {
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
}

export interface ExperienceRow {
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
}

export interface EducationRow {
  id: string;
  degree: string;
  institution: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  grade: string | null;
  achievements: string[];
}

export interface CertificationRow {
  id: string;
  title: string;
  issuer: string;
  issue_date: string;
  credential_url: string | null;
  image_url: string | null;
  description: string | null;
  is_achievement: boolean;
}

export interface ServiceRow {
  id: string;
  title: string;
  description: string | null;
  icon: string | null;
  cta_label: string | null;
}