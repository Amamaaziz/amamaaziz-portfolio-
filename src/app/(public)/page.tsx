import { Hero } from "@/components/sections/Hero";
import { SkillsPreview } from "@/components/sections/SkillsPreview";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { CtaBanner } from "@/components/sections/CtaBanner";
import {
  getProfile, getSocialLinks, getSkills, getFeaturedProjects,
} from "@/services/portfolio";

export default async function Home() {
  const [profile, socials, skills, featured] = await Promise.all([
    getProfile(), getSocialLinks(), getSkills(), getFeaturedProjects(),
  ]);

  return (
    <>
      <Hero profile={profile} socials={socials} />
      <SkillsPreview skills={skills} />
      <FeaturedProjects projects={featured} />
      <CtaBanner />
    </>
  );
}