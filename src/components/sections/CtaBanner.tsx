import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function CtaBanner() {
  return (
    <Section className="pt-0">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-purple-dark p-10 text-center text-white shadow-soft sm:p-16">
          <div aria-hidden className="pointer-events-none absolute -left-20 -top-20 size-64 rounded-full bg-lavender/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-purple-deep/50 blur-3xl" />
          <div className="relative">
            <h2 className="font-display text-3xl sm:text-4xl">Have a project in mind?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lavender-soft">
              I&rsquo;m open to freelance work and collaborations. Let&rsquo;s talk about what you&rsquo;re building.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-lavender px-8 py-3 text-sm font-medium text-purple-dark transition hover:scale-[1.03] hover:bg-lavender-soft"
            >
              Let&rsquo;s Connect
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}