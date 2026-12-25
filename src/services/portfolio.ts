import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import {
  emptyProfile, toProfile, toSocialLink, toSkill, toProject,
  toExperience, toEducation, toCertification, toService,
} from "@/lib/mappers";
import type {
  Profile, SocialLink, Skill, Project, Experience, Education, Certification, Service,
} from "@/types";
import type {
  ProfileRow, SocialLinkRow, SkillRow, ProjectRow, ExperienceRow,
  EducationRow, CertificationRow, ServiceRow,
} from "@/types/database";

// Each function is cached and tagged. Phase 5 admin actions will refresh a
// tag (e.g. "projects") right after a save so the public site updates.

function fail(table: string, message: string): never {
  throw new Error(`Supabase query failed (${table}): ${message}`);
}

export async function getProfile(): Promise<Profile> {
  "use cache";
  cacheLife("hours");
  cacheTag("profile");
  const { data, error } = await createPublicClient()
    .from("profiles").select("*").maybeSingle();
  if (error) fail("profiles", error.message);
  return data ? toProfile(data as ProfileRow) : emptyProfile;
}

export async function getSocialLinks(): Promise<SocialLink[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("social_links");
  const { data, error } = await createPublicClient()
    .from("social_links").select("*")
    .eq("is_visible", true).order("sort_order");
  if (error) fail("social_links", error.message);
  return (data as SocialLinkRow[]).map(toSocialLink);
}

export async function getSkills(): Promise<Skill[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("skills");
  const { data, error } = await createPublicClient()
    .from("skills").select("*")
    .eq("is_visible", true).order("sort_order");
  if (error) fail("skills", error.message);
  return (data as SkillRow[]).map(toSkill);
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");
  const { data, error } = await createPublicClient()
    .from("projects").select("*")
    .eq("is_published", true)
    .order("sort_order").order("created_at", { ascending: false });
  if (error) fail("projects", error.message);
  return (data as ProjectRow[]).map(toProject);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");
  const { data, error } = await createPublicClient()
    .from("projects").select("*")
    .eq("is_published", true).eq("is_featured", true)
    .order("sort_order").limit(6);
  if (error) fail("projects", error.message);
  return (data as ProjectRow[]).map(toProject);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");
  const { data, error } = await createPublicClient()
    .from("projects").select("*")
    .eq("is_published", true).eq("slug", slug).maybeSingle();
  if (error) fail("projects", error.message);
  return data ? toProject(data as ProjectRow) : null;
}

export async function getExperience(): Promise<Experience[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("experience");
  const { data, error } = await createPublicClient()
    .from("experience").select("*")
    .eq("is_visible", true).order("start_date", { ascending: false });
  if (error) fail("experience", error.message);
  return (data as ExperienceRow[]).map(toExperience);
}

export async function getEducation(): Promise<Education[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("education");
  const { data, error } = await createPublicClient()
    .from("education").select("*")
    .eq("is_visible", true)
    .order("sort_order").order("start_date", { ascending: false });
  if (error) fail("education", error.message);
  return (data as EducationRow[]).map(toEducation);
}

export async function getCertifications(): Promise<Certification[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("certifications");
  const { data, error } = await createPublicClient()
    .from("certifications").select("*")
    .eq("is_visible", true)
    .order("sort_order").order("issue_date", { ascending: false });
  if (error) fail("certifications", error.message);
  return (data as CertificationRow[]).map(toCertification);
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("services");
  const { data, error } = await createPublicClient()
    .from("services").select("*")
    .eq("is_visible", true).order("sort_order");
  if (error) fail("services", error.message);
  return (data as ServiceRow[]).map(toService);
}