import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const formatMonthYear = (iso: string) => monthYear.format(new Date(iso));

export function formatRange(start: string, end: string | null, isCurrent: boolean) {
  const from = formatMonthYear(start);
  if (isCurrent) return `${from} – Present`;
  return end ? `${from} – ${formatMonthYear(end)}` : from;
}
const dateTimeUTC = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

export const formatDateTimeUTC = (iso: string) => `${dateTimeUTC.format(new Date(iso))} UTC`;
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);