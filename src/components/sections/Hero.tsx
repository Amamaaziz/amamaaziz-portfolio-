import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FloatingShapes } from "@/components/motion/FloatingShapes";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { Reveal, RevealCurtain } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { HeroParallax } from "@/components/motion/HeroParallax";
import type { Profile, SocialLink } from "@/types";

export function Hero({ profile, socials }: { profile: Profile; socials: SocialLink[] }) {
  const initials = profile.fullName
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <HeroParallax className="relative overflow-hidden">
      <FloatingShapes />

      <Container className="relative grid min-h-[calc(100svh-4rem)] items-center gap-12 py-16 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Reveal y={10}>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-purple-deep dark:text-lavender">
              Hello, I&rsquo;m
            </p>
          </Reveal>
          <h1 className="font-display text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            <AnimatedText text={profile.fullName} delay={0.05} />
          </h1>
          {profile.title && (
            <Reveal delay={0.22} y={14}>
              <p className="text-gradient mt-4 font-display text-2xl sm:text-3xl">
                {profile.title}
              </p>
            </Reveal>
          )}
          {profile.intro && (
            <Reveal delay={0.32} y={14}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>
            </Reveal>
          )}

          <Reveal delay={0.42} y={16}>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton>
                <ButtonLink href="/projects">View My Work</ButtonLink>
              </MagneticButton>
              <MagneticButton>
                <ButtonLink href="/contact" variant="secondary">Let&rsquo;s Connect</ButtonLink>
              </MagneticButton>
            </div>
          </Reveal>

          {socials.length > 0 && (
            <Reveal delay={0.5} y={12}>
              <ul className="mt-8 flex flex-wrap gap-3">
                {socials.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.url}
                      target={s.url.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-line bg-surface/65 px-4 py-1.5 text-sm text-muted backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-lavender hover:text-purple-deep hover:shadow-soft dark:hover:text-lavender"
                    >
                      {s.platform} <ArrowUpRight className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        <div className="relative mx-auto aspect-square w-64 sm:w-80 lg:w-96">
          {/* Slowly orbiting iridescent halo ring */}
          <div
            aria-hidden
            className="orbit-ring absolute -inset-6 rounded-full border border-dashed border-lavender/50 dark:border-lavender/25"
          />
          <div
            aria-hidden
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] border-2 border-lavender/80"
          />
          <div
            aria-hidden
            className="absolute -inset-4 rounded-[3rem] bg-[radial-gradient(circle,rgba(185,165,232,0.3)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(112,82,160,0.35)_0%,transparent_70%)]"
          />
          <RevealCurtain delay={0.15} className="relative size-full overflow-hidden rounded-[2.5rem] bg-lavender-gradient shadow-soft">
            {profile.avatarUrl ? (
              <Image
                src={profile.avatarUrl}
                alt={profile.fullName}
                fill
                priority
                sizes="(max-width: 640px) 256px, (max-width: 1024px) 320px, 384px"
                className="object-cover transition duration-700 hover:scale-105"
              />
            ) : (
              <span className="grid size-full place-items-center font-display text-7xl text-white/90 sm:text-8xl">
                {initials}
              </span>
            )}
          </RevealCurtain>
        </div>
      </Container>

      <a
        href="#skills"
        aria-label="Scroll to skills"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-muted transition hover:text-purple-deep dark:hover:text-lavender md:flex"
      >
        <span>Scroll</span>
        <span className="relative h-8 w-px overflow-hidden bg-line">
          <span className="animate-scroll-drop absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-purple-deep to-lavender dark:via-lavender" />
        </span>
      </a>
    </HeroParallax>
  );
}
