"use cache";

import Link from "next/link";
import { cacheLife, cacheTag } from "next/cache";
import { Container } from "@/components/ui/Container";
import { getSocialLinks } from "@/services/portfolio";
import { getSiteSettings } from "@/services/site";

const links = [
  { href: "/about", label: "About" },
  { href: "/education", label: "Education" },
  { href: "/certifications", label: "Certifications" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export async function Footer() {
  cacheLife("days");
  cacheTag("social_links", "website_settings");
  const [socials, site] = await Promise.all([getSocialLinks(), getSiteSettings()]);

  return (
    <footer className="border-t border-line py-12">
      <Container className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-xl text-purple-deep dark:text-lavender">{site.siteTitle}</p>
          {site.footerText && (
            <p className="mt-2 max-w-xs whitespace-pre-line text-sm text-muted">{site.footerText}</p>
          )}
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-purple-deep dark:hover:text-lavender">
              {l.label}
            </Link>
          ))}
        </nav>
        <ul className="flex flex-wrap gap-4 text-sm text-muted">
          {socials.map((s) => (
            <li key={s.id}>
              <a
                href={s.url}
                target={s.url.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="hover:text-purple-deep dark:hover:text-lavender"
              >
                {s.platform}
              </a>
            </li>
          ))}
        </ul>
      </Container>
      <Container className="mt-8 text-xs text-muted">
        © {new Date().getFullYear()} {site.siteTitle}. All rights reserved.
      </Container>
    </footer>
  );
}