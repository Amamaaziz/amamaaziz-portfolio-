import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { getProfile, getSocialLinks } from "@/services/portfolio";

export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const [profile, socials] = await Promise.all([getProfile(), getSocialLinks()]);

    const info = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: profile.location },
  ].filter((i) => i.label);

  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's work together" description="Send a message and I'll get back to you." />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-display text-2xl">Contact information</h2>
            <ul className="mt-6 space-y-4">
              {info.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex items-center gap-3">
                  <Icon aria-hidden className="size-5 text-purple-deep dark:text-lavender" />
                  {href ? <a href={href} className="hover:underline">{label}</a> : <span>{label}</span>}
                </li>
              ))}
            </ul>
            <h2 className="mt-10 font-display text-2xl">Find me online</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.url}
                    target={s.url.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="rounded-full border border-line px-4 py-1.5 text-sm text-muted transition hover:border-lavender hover:text-purple-deep dark:hover:text-lavender"
                  >
                    {s.platform}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ContactForm />
        </Container>
      </Section>
    </>
  );
}