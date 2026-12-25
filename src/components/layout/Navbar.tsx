"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

const links = [
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({
  siteName = "Portfolio",
  logoUrl = null,
}: {
  siteName?: string;
  logoUrl?: string | null;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const linkClass = (href: string) =>
    cn(
      "relative text-sm transition hover:text-purple-deep dark:hover:text-lavender",
      pathname.startsWith(href) ? "font-medium text-purple-deep dark:text-lavender" : "text-muted"
    );

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[var(--bg)]/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-display text-xl text-purple-deep transition hover:opacity-85 dark:text-lavender"
        >
          {logoUrl && (
            <span className="relative size-8 overflow-hidden rounded-lg">
              <Image src={logoUrl} alt="" fill sizes="32px" className="object-contain" unoptimized={logoUrl.endsWith(".svg")} />
            </span>
          )}
          <span>{siteName}</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="p-2"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>
      {open && (
        <nav className="border-t border-line md:hidden" aria-label="Mobile">
          <Container className="flex flex-col py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn("py-3", linkClass(l.href))}
              >
                {l.label}
              </Link>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}