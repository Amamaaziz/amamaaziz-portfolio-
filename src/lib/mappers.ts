import type {
  Profile, SocialLink, Skill, Project, Experience, Education, Certification, Service,
} from "@/types";
import type {
  ProfileRow, SocialLinkRow, SkillRow, ProjectRow, ExperienceRow,
  EducationRow, CertificationRow, ServiceRow,
} from "@/types/database";

// Shown only if the profiles table has no row yet (e.g. a fresh database).
export const emptyProfile: Profile = {
  fullName: "Portfolio",
  title: "",
  intro: "",
  bio: "",
  email: "",
  phone: "",
  location: "",
  avatarUrl: null,
  resumeUrl: null,
  interests: [],
  stats: [],
};

export const toProfile = (r: ProfileRow): Profile => ({
  fullName: r.full_name,
  title: r.title,
  intro: r.intro ?? "",
  bio: r.bio ?? "",
  email: r.email ?? "",
  phone: r.phone ?? "",
  location: r.location ?? "",
  avatarUrl: r.avatar_url,
  resumeUrl: r.resume_url,
  interests: r.about_interests,
  stats: r.stats,
});

export const toSocialLink = (r: SocialLinkRow): SocialLink => ({
  id: r.id, platform: r.platform, url: r.url,
});

export const toSkill = (r: SkillRow): Skill => ({
  id: r.id,
  name: r.name,
  category: r.category,
  proficiency: r.proficiency,
  iconUrl: r.icon_url ?? null,
});

export const toProject = (r: ProjectRow): Project => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  shortDescription: r.short_description ?? "",
  description: r.description ?? "",
  category: r.category ?? "Other",
  techStack: r.tech_stack,
  thumbnailUrl: r.thumbnail_url,
  images: r.images,
  liveUrl: r.live_url,
  githubUrl: r.github_url,
  isFeatured: r.is_featured,
});

export const toExperience = (r: ExperienceRow): Experience => ({
  id: r.id,
  company: r.company,
  jobTitle: r.job_title,
  location: r.location ?? "",
  startDate: r.start_date,
  endDate: r.end_date,
  isCurrent: r.is_current,
  description: r.description ?? "",
  responsibilities: r.responsibilities,
  technologies: r.technologies,
});

export const toEducation = (r: EducationRow): Education => ({
  id: r.id,
  degree: r.degree,
  institution: r.institution,
  startDate: r.start_date,
  endDate: r.end_date,
  isCurrent: r.is_current,
  grade: r.grade,
  achievements: r.achievements,
});

export const toCertification = (r: CertificationRow): Certification => ({
  id: r.id,
  title: r.title,
  issuer: r.issuer,
  issueDate: r.issue_date,
  credentialUrl: r.credential_url,
  imageUrl: r.image_url,
  description: r.description ?? "",
  isAchievement: r.is_achievement,
});

export const toService = (r: ServiceRow): Service => ({
  id: r.id,
  title: r.title,
  description: r.description ?? "",
  icon: r.icon ?? "Sparkles",
  ctaLabel: r.cta_label ?? "Get in touch",
});