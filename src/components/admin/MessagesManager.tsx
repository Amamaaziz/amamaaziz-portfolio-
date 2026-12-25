"use client";
import { useMemo, useState, useTransition } from "react";
import {
  ChevronLeft, ChevronRight, Eye, Mail, MailOpen, Reply, Search, Trash2,
} from "lucide-react";
import { deleteMessage, markMessageRead } from "@/actions/contact";
import { cn, formatDateTimeUTC } from "@/lib/utils";
import { Modal } from "./Modal";
import type { AdminMessage } from "@/types/admin";

type Filter = "all" | "unread" | "read";
const PAGE_SIZE = 10;

const iconBtn =
  "rounded-lg p-2 text-muted transition hover:bg-lavender-soft/40 hover:text-purple-deep disabled:opacity-40 dark:hover:text-lavender";

export function MessagesManager({ rows }: { rows: AdminMessage[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(0);
  const [viewing, setViewing] = useState<AdminMessage | null>(null);
  const [deleting, setDeleting] = useState<AdminMessage | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [pending, start] = useTransition();

  const unreadCount = useMemo(() => rows.filter((r) => !r.is_read).length, [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((m) => {
      if (filter === "unread" && m.is_read) return false;
      if (filter === "read" && !m.is_read) return false;
      if (!q) return true;
      return [m.name, m.email, m.subject, m.message].some((v) => v.toLowerCase().includes(q));
    });
  }, [rows, query, filter]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const visible = filtered.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE);

  const toggleRead = (m: AdminMessage, nextRead: boolean) =>
    start(async () => {
      setFeedback(null);
      const res = await markMessageRead(m.id, nextRead);
      if (!res.ok) {
        setFeedback({ type: "error", text: res.error });
      } else {
        setFeedback({ type: "ok", text: nextRead ? "Marked as read." : "Marked as unread." });
        if (viewing?.id === m.id) setViewing({ ...viewing, is_read: nextRead });
      }
    });

  const handleOpen = (m: AdminMessage) => {
    setViewing(m);
    if (!m.is_read) {
      start(async () => {
        const res = await markMessageRead(m.id, true);
        if (res.ok) setViewing((prev) => (prev?.id === m.id ? { ...prev, is_read: true } : prev));
      });
    }
  };

  const handleDelete = (m: AdminMessage) => {
    setDeleting(null);
    if (viewing?.id === m.id) setViewing(null);
    start(async () => {
      setFeedback(null);
      const res = await deleteMessage(m.id);
      if (!res.ok) setFeedback({ type: "error", text: res.error });
      else setFeedback({ type: "ok", text: "Message deleted." });
    });
  };

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All", count: rows.length },
    { id: "unread", label: "Unread", count: unreadCount },
    { id: "read", label: "Read", count: rows.length - unreadCount },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <label htmlFor="message-search" className="sr-only">Search messages</label>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            id="message-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            placeholder="Search name, email, or subject"
            className="w-full rounded-full border border-line bg-surface py-2.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-muted focus:border-lavender focus:ring-2 focus:ring-lavender/40"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter messages">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => {
                setFilter(f.id);
                setPage(0);
              }}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition",
                filter === f.id
                  ? "border-purple-deep bg-purple-deep text-white"
                  : "border-line text-muted hover:border-lavender hover:text-purple-deep dark:hover:text-lavender"
              )}
            >
              {f.label} <span className="ml-1 opacity-75">({f.count})</span>
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <p
          role={feedback.type === "error" ? "alert" : "status"}
          className={cn(
            "rounded-xl p-3 text-sm",
            feedback.type === "error"
              ? "bg-red-500/10 text-red-700 dark:text-red-300"
              : "bg-lavender-soft/50 text-purple-dark dark:bg-purple-dark dark:text-lavender-soft"
          )}
        >
          {feedback.text}
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-card border border-dashed border-line p-12 text-center text-muted">
          {rows.length === 0 ? "No contact messages yet." : "No messages match your filter."}
        </div>
      ) : (
        <div className={cn("overflow-x-auto rounded-card border border-line bg-surface shadow-soft", pending && "opacity-70")}>
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Sender</th>
                <th className="px-5 py-3 font-medium">Subject</th>
                <th className="px-5 py-3 font-medium">Received</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {visible.map((m) => (
                <tr
                  key={m.id}
                  className={cn(
                    "transition hover:bg-lavender-soft/15",
                    !m.is_read && "bg-lavender-soft/20 dark:bg-purple-dark/40"
                  )}
                >
                  <td className="px-5 py-3">
                    <button
                      type="button"
                      onClick={() => handleOpen(m)}
                      className="text-left"
                    >
                      <p className="flex items-center gap-2 font-medium">
                        {!m.is_read && (
                          <span aria-label="Unread" className="size-2 shrink-0 rounded-full bg-purple-deep dark:bg-lavender" />
                        )}
                        {m.name}
                      </p>
                      <p className="text-xs text-muted">{m.email}</p>
                    </button>
                  </td>
                  <td className="max-w-xs px-5 py-3">
                    <button
                      type="button"
                      onClick={() => handleOpen(m)}
                      className="block w-full truncate text-left hover:text-purple-deep dark:hover:text-lavender"
                    >
                      <span className={cn(!m.is_read && "font-medium")}>{m.subject}</span>
                    </button>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-xs text-muted">
                    {formatDateTimeUTC(m.created_at)}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        aria-label={`View message from ${m.name}`}
                        onClick={() => handleOpen(m)}
                        className={iconBtn}
                      >
                        <Eye className="size-4" />
                      </button>
                      <button
                        type="button"
                        disabled={pending}
                        aria-label={m.is_read ? `Mark message from ${m.name} unread` : `Mark message from ${m.name} read`}
                        title={m.is_read ? "Mark unread" : "Mark read"}
                        onClick={() => toggleRead(m, !m.is_read)}
                        className={iconBtn}
                      >
                        {m.is_read ? <Mail className="size-4" /> : <MailOpen className="size-4" />}
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete message from ${m.name}`}
                        onClick={() => setDeleting(m)}
                        className={cn(iconBtn, "hover:!text-red-600")}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pages > 1 && (
        <div className="flex items-center justify-between text-sm text-muted">
          <span>Page {current + 1} of {pages}</span>
          <div className="flex gap-2">
            <button aria-label="Previous page" disabled={current === 0} onClick={() => setPage(current - 1)} className={iconBtn}>
              <ChevronLeft className="size-4" />
            </button>
            <button aria-label="Next page" disabled={current >= pages - 1} onClick={() => setPage(current + 1)} className={iconBtn}>
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      )}

      <Modal
        open={viewing !== null}
        onClose={() => setViewing(null)}
        size="lg"
        title={viewing?.subject ?? "Message"}
      >
        {viewing && (
          <div className="space-y-5">
            <dl className="grid gap-3 rounded-xl border border-line bg-[var(--bg)] p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted">From</dt>
                <dd className="font-medium">{viewing.name}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Email</dt>
                <dd>
                  <a href={`mailto:${viewing.email}`} className="text-purple-deep hover:underline dark:text-lavender">
                    {viewing.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Received</dt>
                <dd>{formatDateTimeUTC(viewing.created_at)}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Status</dt>
                <dd>{viewing.is_read ? "Read" : "Unread"}</dd>
              </div>
            </dl>

            <div className="whitespace-pre-line rounded-xl border border-line bg-surface p-5 text-sm leading-relaxed">
              {viewing.message}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${viewing.email}?subject=${encodeURIComponent(`Re: ${viewing.subject}`)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-purple-deep px-5 py-2 text-sm font-medium text-white transition hover:bg-purple-dark"
                >
                  <Reply className="size-4" /> Reply via email
                </a>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => toggleRead(viewing, !viewing.is_read)}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2 text-sm text-muted transition hover:border-lavender hover:text-purple-deep disabled:opacity-60 dark:hover:text-lavender"
                >
                  {viewing.is_read ? (
                    <><Mail className="size-4" /> Mark unread</>
                  ) : (
                    <><MailOpen className="size-4" /> Mark read</>
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={() => setDeleting(viewing)}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-red-600 transition hover:bg-red-500/10 dark:text-red-400"
              >
                <Trash2 className="size-4" /> Delete
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={deleting !== null} onClose={() => setDeleting(null)} title="Delete message?">
        {deleting && (
          <div className="space-y-5">
            <p className="text-sm">
              The message from <strong>{deleting.name}</strong> ({deleting.subject}) will be permanently deleted.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleting(null)}
                className="rounded-full border border-line px-6 py-2.5 text-sm text-muted hover:border-lavender"
              >
                Cancel
              </button>
              <button
                disabled={pending}
                onClick={() => handleDelete(deleting)}
                className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
