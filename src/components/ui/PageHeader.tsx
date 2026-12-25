import { Container } from "./Container";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { Reveal, RevealLine } from "@/components/motion/Reveal";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHeader({ eyebrow, title, description }: Props) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 opacity-35 dark:opacity-20" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(circle,rgba(185,165,232,0.38)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(112,82,160,0.35)_0%,transparent_70%)]"
      />
      <Container className="relative py-16 sm:py-24">
        {eyebrow && (
          <Reveal y={10}>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.22em] text-purple-deep dark:text-lavender">
              {eyebrow}
            </p>
          </Reveal>
        )}
        <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
          <AnimatedText text={title} delay={0.05} />
        </h1>
        {description && (
          <Reveal delay={0.2} y={12}>
            <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>
          </Reveal>
        )}
      </Container>
      <RevealLine />
    </section>
  );
}
