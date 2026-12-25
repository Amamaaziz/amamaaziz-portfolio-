"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LogOut, Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { logoutAction } from "@/actions/auth";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ADMIN_NAV } from "@/lib/admin-nav";
import { cn } from "@/lib/utils";

function NavList({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
      {ADMIN_NAV.map((item) => {
        const Icon = item.icon;
        const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
        const base = cn(
          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
          collapsed && "justify-center px-0"
        );
        const content = (
          <>
            <Icon className="size-5 shrink-0" aria-hidden />
            {collapsed ? (
              <span className="sr-only">{item.label}</span>
            ) : (
              <span className="flex-1 truncate">{item.label}</span>
            )}
          </>
        );

        if (!item.ready) {
          return (
            <span
              key={item.href}
              aria-disabled="true"
              title={`${item.label}: coming in ${item.phase}`}
              className={cn(base, "cursor-not-allowed text-muted/60")}
            >
              {content}
              {!collapsed && (
                <span className="rounded-full bg-lavender-soft/50 px-2 py-0.5 text-[10px] uppercase tracking-wide dark:bg-purple-dark">
                  {item.phase}
                </span>
              )}
            </span>
          );
        }
        return (
          <Link
            key={item.href}
            href={item.href}
            title={item.label}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              base,
              active
                ? "bg-purple-deep text-white shadow-soft"
                : "text-muted hover:bg-lavender-soft/40 hover:text-purple-deep dark:hover:text-lavender"
            )}
          >
            {content}
          </Link>
        );
      })}
    </nav>
  );
}

function LogoutButton({ collapsed }: { collapsed: boolean }) {
  return (
    <form action={logoutAction} className="border-t border-line p-3">
      <button
        type="submit"
        title="Logout"
        className={cn(
          "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted transition hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400",
          collapsed && "justify-center px-0"
        )}
      >
        <LogOut className="size-5 shrink-0" aria-hidden />
        {collapsed ? <span className="sr-only">Logout</span> : "Logout"}
      </button>
    </form>
  );
}

export function AdminShell({ email, children }: { email: string; children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer]);

  return (
    <div className="flex min-h-svh">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "sticky top-0 hidden h-svh shrink-0 flex-col border-r border-line bg-surface transition-[width] duration-200 lg:flex",
          collapsed ? "w-[4.5rem]" : "w-64"
        )}
      >
        <div className={cn("flex h-16 items-center border-b border-line px-4", collapsed ? "justify-center" : "justify-between")}>
          {!collapsed && <span className="font-display text-lg text-purple-deep dark:text-lavender">Admin</span>}
          <button
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="rounded-lg p-2 text-muted hover:bg-lavender-soft/40"
          >
            {collapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}
          </button>
        </div>
        <NavList collapsed={collapsed} />
        <LogoutButton collapsed={collapsed} />
      </aside>

      {/* Mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button aria-label="Close menu" className="absolute inset-0 bg-purple-dark/50" onClick={() => setDrawer(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-surface shadow-soft">
            <div className="flex h-16 items-center justify-between border-b border-line px-4">
              <span className="font-display text-lg text-purple-deep dark:text-lavender">Admin</span>
              <button onClick={() => setDrawer(false)} aria-label="Close menu" className="rounded-lg p-2 text-muted">
                <X className="size-5" />
              </button>
            </div>
            <NavList collapsed={false} onNavigate={() => setDrawer(false)} />
            <LogoutButton collapsed={false} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-[var(--bg)]/80 px-4 backdrop-blur-md sm:px-8">
          <button onClick={() => setDrawer(true)} aria-label="Open menu" className="rounded-lg p-2 text-muted lg:hidden">
            <Menu className="size-5" />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-sm text-muted sm:block">{email}</span>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-sm text-muted transition hover:border-lavender hover:text-purple-deep dark:hover:text-lavender"
            >
              View site <ExternalLink className="size-3.5" />
            </Link>
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}