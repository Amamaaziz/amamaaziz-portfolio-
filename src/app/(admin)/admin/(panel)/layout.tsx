import { Suspense } from "react";
import { AdminGate } from "@/components/admin/AdminGate";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="grid min-h-svh place-items-center text-muted">Loading admin…</div>}>
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}