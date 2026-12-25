import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary";

const styles: Record<Variant, string> = {
  primary:
    "bg-purple-deep text-white shadow-soft hover:bg-purple-dark hover:shadow-[0_14px_34px_-10px_rgba(112,82,160,0.5)]",
  secondary:
    "border border-line bg-surface/80 backdrop-blur-sm hover:border-lavender hover:text-purple-deep dark:hover:text-lavender",
};

interface Props {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

export function ButtonLink({ href, variant = "primary", className, children }: Props) {
  const classes = cn(
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium transition duration-300 active:scale-[0.97]",
    styles[variant],
    className
  );
  const content = (
    <>
      {variant === "primary" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition duration-700 group-hover:translate-x-full"
        />
      )}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </>
  );
  const external = /^(https?:|mailto:)/.test(href);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }
  return <Link href={href} className={classes}>{content}</Link>;
}
