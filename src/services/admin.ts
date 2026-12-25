import "server-only";
import { connection } from "next/server";
import { requireAdmin } from "@/lib/auth";

interface Result<T> { data: T | null; error: { message: string } | null }
interface Counted { count: number | null; error: { message: string } | null }

const rows = <T,>(r: Result<T[]>, label: string): T[] => {
  if (r.error) throw new Error(`Dashboard (${label}): ${r.error.message}`);
  return r.data ?? [];
};
const count = (r: Counted, label: string): number => {
  if (r.error) throw new Error(`Dashboard (${label}): ${r.error.message}`);
  return r.count ?? 0;
};

const SHORT_CATEGORY: Record<string, string> = {
  frontend: "Frontend", backend: "Backend", database: "Database",
  languages: "Languages", tools: "Tools", other: "Other",
};

export interface DashboardData {
  totals: { projects: number; skills: number; messages: number; unreadMessages: number; certifications: number };
  completion: { percent: number; missing: string[] };
  skillsByCategory: { name: string; value: number }[];
  messagesPerDay: { day: string; count: number }[];
  recentMessages: { id: string; name: string; subject: string; is_read: boolean; created_at: string }[];
  recentActivity: { id: string; action: string; entity_type: string; created_at: string }[];
}

export async function getDashboardData(): Promise<DashboardData> {
  await connection(); // request-time data: never prerender or cache
  const { supabase } = await requireAdmin();

  const head = { count: "exact", head: true } as const;
  const days = 14;
  const since = new Date(Date.now() - (days - 1) * 86_400_000);
  since.setUTCHours(0, 0, 0, 0);

  const [
    projectsC, skillsC, messagesC, unreadC, certsC, socialsC,
    profileR, skillRowsR, recentMsgR, logsR, sinceR,
  ] = await Promise.all([
    supabase.from("projects").select("id", head),
    supabase.from("skills").select("id", head),
    supabase.from("contact_messages").select("id", head),
    supabase.from("contact_messages").select("id", head).eq("is_read", false),
    supabase.from("certifications").select("id", head),
    supabase.from("social_links").select("id", head),
    supabase.from("profiles").select("*").maybeSingle(),
    supabase.from("skills").select("category"),
    supabase.from("contact_messages").select("id,name,subject,is_read,created_at")
      .order("created_at", { ascending: false }).limit(5),
    supabase.from("admin_activity_logs").select("id,action,entity_type,created_at")
      .order("created_at", { ascending: false }).limit(8),
    supabase.from("contact_messages").select("created_at")
      .gte("created_at", since.toISOString()).limit(1000),
  ]);

  const totals = {
    projects: count(projectsC, "projects"),
    skills: count(skillsC, "skills"),
    messages: count(messagesC, "messages"),
    unreadMessages: count(unreadC, "unread"),
    certifications: count(certsC, "certifications"),
  };

  // Profile completion
  if (profileR.error) throw new Error(`Dashboard (profile): ${profileR.error.message}`);
  const p = profileR.data as Record<string, unknown> | null;
  const filled = (k: string) => typeof p?.[k] === "string" && (p[k] as string).trim() !== "";
  const checks: [string, boolean][] = [
    ["Name", filled("full_name")],
    ["Professional title", filled("title")],
    ["Introduction", filled("intro")],
    ["Biography", filled("bio")],
    ["Email", filled("email")],
    ["Phone", filled("phone")],
    ["Location", filled("location")],
    ["Profile picture", filled("avatar_url")],
    ["Resume", filled("resume_url")],
    ["Interests", Array.isArray(p?.about_interests) && (p.about_interests as unknown[]).length > 0],
    ["Social links", count(socialsC, "social_links") > 0],
    ["At least one project", totals.projects > 0],
  ];
  const completion = {
    percent: Math.round((checks.filter(([, ok]) => ok).length / checks.length) * 100),
    missing: checks.filter(([, ok]) => !ok).map(([name]) => name),
  };

  // Skills by category
  const bySkill = new Map<string, number>();
  for (const r of rows<{ category: string }>(skillRowsR, "skill categories")) {
    bySkill.set(r.category, (bySkill.get(r.category) ?? 0) + 1);
  }
  const skillsByCategory = [...bySkill].map(([k, value]) => ({ name: SHORT_CATEGORY[k] ?? k, value }));

  // Messages per day (last 14 days, UTC)
  const buckets = new Map<string, number>();
  for (let i = 0; i < days; i++) {
    buckets.set(new Date(since.getTime() + i * 86_400_000).toISOString().slice(0, 10), 0);
  }
  for (const r of rows<{ created_at: string }>(sinceR, "messages by day")) {
    const key = r.created_at.slice(0, 10);
    if (buckets.has(key)) buckets.set(key, (buckets.get(key) ?? 0) + 1);
  }
  const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  const messagesPerDay = [...buckets].map(([key, c]) => ({ day: fmt.format(new Date(key)), count: c }));

  return {
    totals,
    completion,
    skillsByCategory,
    messagesPerDay,
    recentMessages: rows(recentMsgR, "recent messages"),
    recentActivity: rows(logsR, "recent activity"),
  };
}