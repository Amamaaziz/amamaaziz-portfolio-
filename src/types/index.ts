export type SkillCategory =
  | "frontend"
  | "backend"
  | "database"
  | "languages"
  | "tools"
  | "other";

export interface Profile {
  fullName: string;
  title: string;
  intro: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  avatarUrl: string | null;
  resumeUrl: string | null;
  interests: string[];
  stats: { label: string; value: number; suffix?: string }[];
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: number;
  iconUrl: string | null;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: string;
  techStack: string[];
  thumbnailUrl: string | null;
  images: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  isFeatured: boolean;
}

export interface Experience {
  id: string;
  company: string;
  jobTitle: string;
  location: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  grade: string | null;
  achievements: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl: string | null;
  imageUrl: string | null;
  description: string;
  isAchievement: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  ctaLabel: string;
}