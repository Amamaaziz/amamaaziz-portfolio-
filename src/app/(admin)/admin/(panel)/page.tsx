import Link from "next/link";
import { Award, FolderKanban, Mail, Sparkles } from "lucide-react";
import { StatCard } from "@/components/admin/StatCard";
import { ChartsLazy } from "@/components/admin/ChartsLazy";
import { getDashboardData } from "@/services/admin";
import { formatDateTimeUTC } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

const ACTION_LABEL: Record<string, string> = {
  login: "Signed in", logout: "Signed out", create: "Created",
  update: "Updated", delete: "Deleted", upload: "Uploaded",
};

export default async function DashboardPage() {
  const d = await getDashboardData();
  const { totals, completion } = d;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl">Dashboard</h1>
        <p className="mt-1 text-muted">An overview of your portfolio content.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Projects" value={totals.projects} icon={FolderKanban} />
        <StatCard label="Skills" value={totals.skills} icon={Sparkles} />
        <StatCard label="Messages" value={totals.messages} hint={`${totals.unreadMessages} unread`} icon={Mail} />
        <StatCard label="Certifications" value={totals.certifications} icon={Award} />
      </div>

      <ChartsLazy messagesPerDay={d.messagesPerDay} skillsByCategory={d.skillsByCategory} />

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-card border border-line bg-surface p-6 shadow-soft">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-lg">Profile completion</h2>
            <span className="text-2xl font-display text-purple-deep dark:text-lavender">{completion.percent}%</span>
          </div>
          <div
            className="mt-4 h-2 overflow-hidden rounded-full bg-lavender-soft/50 dark:bg-purple-dark"
            role="progressbar" aria-valuenow={completion.percent} aria-valuemin={0} aria-valuemax={100}
            aria-label="Profile completion"
          >
            <div className="h-full rounded-full bg-lavender-gradient" style={{ width: `${completion.percent}%` }} />
          </div>
          {completion.missing.length > 0 ? (
            <>
              <p className="mt-4 text-sm text-muted">Still missing:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                {completion.missing.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </>
          ) : (
            <p className="mt-4 text-sm text-muted">Everything is filled in.</p>
          )}
        </section>

        <section className="rounded-card border border-line bg-surface p-6 shadow-soft">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-display text-lg">Recent messages</h2>
            <Link href="/admin/messages" className="text-xs font-medium text-purple-deep hover:underline dark:text-lavender">
              View all
            </Link>
          </div>
          {d.recentMessages.length === 0 ? (
            <p className="mt-4 text-sm text-muted">No messages yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-[var(--border)]">
              {d.recentMessages.map((m) => (
                <li key={m.id} className="py-3 first:pt-0 last:pb-0">
                  <Link href="/admin/messages" className="block rounded-lg transition hover:opacity-80">
                    <p className="flex items-center gap-2 text-sm font-medium">
                      {!m.is_read && <span aria-label="Unread" className="size-2 rounded-full bg-purple-deep" />}
                      {m.name}
                    </p>
                    <p className="truncate text-sm text-muted">{m.subject}</p>
                    <p className="text-xs text-muted">{formatDateTimeUTC(m.created_at)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-card border border-line bg-surface p-6 shadow-soft">
          <h2 className="font-display text-lg">Recent admin activity</h2>
          {d.recentActivity.length === 0 ? (
            <p className="mt-4 text-sm text-muted">No activity recorded yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-[var(--border)]">
              {d.recentActivity.map((a) => (
                <li key={a.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-sm">
                    <span className="font-medium">{ACTION_LABEL[a.action] ?? a.action}</span>{" "}
                    <span className="text-muted">· {a.entity_type}</span>
                  </p>
                  <p className="text-xs text-muted">{formatDateTimeUTC(a.created_at)}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}