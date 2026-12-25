import Link from "next/link";
import {
  ArrowRight, Gauge, Layers, Monitor, Server, ShoppingCart, Sparkles, Wrench,
  type LucideIcon,
} from "lucide-react";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import type { Service } from "@/types";

const icons: Record<string, LucideIcon> = { Monitor, Layers, Server, ShoppingCart, Gauge, Wrench };

export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.icon] ?? Sparkles;
  return (
    <SpotlightCard className="transition duration-300 hover:-translate-y-1.5">
      <div className="group flex h-full flex-col rounded-card border border-line bg-surface p-8 shadow-soft transition duration-300 hover:border-lavender">
        <span className="relative z-10 grid size-12 place-items-center rounded-2xl bg-lavender-gradient text-white shadow-soft transition duration-300 group-hover:scale-105">
          <Icon className="size-6" />
        </span>
        <h3 className="relative z-10 mt-5 font-display text-xl">{service.title}</h3>
        <p className="relative z-10 mt-2 flex-1 text-sm text-muted">{service.description}</p>
        <Link
          href="/contact"
          className="relative z-10 mt-6 inline-flex items-center gap-1 text-sm font-medium text-purple-deep hover:underline dark:text-lavender"
        >
          {service.ctaLabel} <ArrowRight className="size-4 transition group-hover:translate-x-1" />
        </Link>
      </div>
    </SpotlightCard>
  );
}