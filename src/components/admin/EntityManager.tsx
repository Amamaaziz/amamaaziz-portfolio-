"use client";
import { useState, useTransition } from "react";
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Pencil, Plus, Trash2 } from "lucide-react";
import { deleteEntity, reorderEntities, toggleField } from "@/actions/content";
import type { ActionResult } from "@/types/actions";
import { cn } from "@/lib/utils";
import { Modal } from "./Modal";

export interface Column<T> {
  header: string;
  cell: (row: T) => React.ReactNode;
}

interface Props<T extends { id: string }> {
  entity: string;
  singular: string;
  rows: T[];
  columns: Column<T>[];
  toggles?: { field: string; label: string }[];
  orderable?: boolean;
  emptyText: string;
  rowName: (row: T) => string;
modalSize?: "md" | "lg";
  form: (args: { row: T | null; onDone: () => void }) => React.ReactNode;
}

const PAGE_SIZE = 10;
const iconBtn =
  "rounded-lg p-2 text-muted transition hover:bg-lavender-soft/40 hover:text-purple-deep disabled:opacity-40 dark:hover:text-lavender";

export function EntityManager<T extends { id: string }>({
  entity, singular, rows, columns, toggles = [], orderable = false, emptyText, rowName, modalSize, form,
}: Props<T>) {
  const [editing, setEditing] = useState<T | "new" | null>(null);
  const [deleting, setDeleting] = useState<T | null>(null);
  const [page, setPage] = useState(0);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [pending, start] = useTransition();

  const Singular = singular.charAt(0).toUpperCase() + singular.slice(1);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const visible = rows.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE);

  const run = (fn: () => Promise<ActionResult>, okText?: string) =>
    start(async () => {
      setMessage(null);
      const res = await fn();
      if (!res.ok) setMessage({ type: "error", text: res.error });
      else if (okText) setMessage({ type: "ok", text: okText });
    });

  const move = (index: number, dir: -1 | 1) => {
    const ids = rows.map((r) => r.id);
    const target = index + dir;
    [ids[index], ids[target]] = [ids[target], ids[index]];
    run(() => reorderEntities(entity, ids));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted">{rows.length} {rows.length === 1 ? singular : `${singular}s`}</p>
        <button
          onClick={() => setEditing("new")}
          className="inline-flex items-center gap-2 rounded-full bg-purple-deep px-5 py-2.5 text-sm font-medium text-white shadow-soft transition hover:bg-purple-dark"
        >
          <Plus className="size-4" /> Add {singular}
        </button>
      </div>

      {message && (
        <p
          role={message.type === "error" ? "alert" : "status"}
          className={cn(
            "rounded-xl p-3 text-sm",
            message.type === "error"
              ? "bg-red-500/10 text-red-700 dark:text-red-300"
              : "bg-lavender-soft/50 text-purple-dark dark:bg-purple-dark dark:text-lavender-soft"
          )}
        >
          {message.text}
        </p>
      )}

      {rows.length === 0 ? (
        <div className="rounded-card border border-dashed border-line p-12 text-center text-muted">{emptyText}</div>
      ) : (
        <div className={cn("overflow-x-auto rounded-card border border-line bg-surface shadow-soft", pending && "opacity-70")}>
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wider text-muted">
              <tr>
                {columns.map((c) => <th key={c.header} className="px-5 py-3 font-medium">{c.header}</th>)}
                {toggles.map((t) => <th key={t.field} className="px-5 py-3 font-medium">{t.label}</th>)}
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {visible.map((row, i) => {
                const index = current * PAGE_SIZE + i;
                return (
                  <tr key={row.id}>
                    {columns.map((c) => <td key={c.header} className="px-5 py-3">{c.cell(row)}</td>)}
                    {toggles.map((t) => {
                      const on = Boolean((row as Record<string, unknown>)[t.field]);
                      return (
                        <td key={t.field} className="px-5 py-3">
                          <button
                            type="button"
                            role="switch"
                            aria-checked={on}
                            aria-label={`${t.label}: ${rowName(row)}`}
                            disabled={pending}
                            onClick={() => run(() => toggleField(entity, row.id, t.field, !on))}
                            className={cn("relative h-6 w-11 rounded-full transition disabled:opacity-60", on ? "bg-purple-deep" : "bg-lavender-soft dark:bg-purple-dark")}
                          >
                            <span className={cn("absolute left-0.5 top-0.5 size-5 rounded-full bg-white transition-transform", on && "translate-x-5")} />
                          </button>
                        </td>
                      );
                    })}
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-1">
                        {orderable && (
                          <>
                            <button aria-label={`Move ${rowName(row)} up`} disabled={pending || index === 0} onClick={() => move(index, -1)} className={iconBtn}>
                              <ArrowUp className="size-4" />
                            </button>
                            <button aria-label={`Move ${rowName(row)} down`} disabled={pending || index === rows.length - 1} onClick={() => move(index, 1)} className={iconBtn}>
                              <ArrowDown className="size-4" />
                            </button>
                          </>
                        )}
                        <button aria-label={`Edit ${rowName(row)}`} onClick={() => setEditing(row)} className={iconBtn}>
                          <Pencil className="size-4" />
                        </button>
                        <button aria-label={`Delete ${rowName(row)}`} onClick={() => setDeleting(row)} className={cn(iconBtn, "hover:!text-red-600")}>
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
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

      <Modal open={editing !== null} onClose={() => setEditing(null)} size={modalSize} title={editing === "new" ? `Add ${singular}` : `Edit ${singular}`}>
        {editing !== null && form({ row: editing === "new" ? null : editing, onDone: () => setEditing(null) })}
      </Modal>

      <Modal open={deleting !== null} onClose={() => setDeleting(null)} title={`Delete ${singular}?`}>
        {deleting && (
          <div className="space-y-5">
            <p className="text-sm">
              <strong>{rowName(deleting)}</strong> will be permanently removed from the database and your public site.
            </p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleting(null)} className="rounded-full border border-line px-6 py-2.5 text-sm text-muted hover:border-lavender">
                Cancel
              </button>
              <button
                disabled={pending}
                onClick={() => {
                  const target = deleting;
                  setDeleting(null);
                  run(() => deleteEntity(entity, target.id), `${Singular} deleted.`);
                }}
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