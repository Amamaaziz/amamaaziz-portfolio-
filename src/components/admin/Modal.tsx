"use client";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  size?: "md" | "lg";
  children: React.ReactNode;
}

export function Modal({ open, onClose, title, size = "md", children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose(); // click on the backdrop
      }}
      className={cn(
        "m-auto w-[calc(100%-2rem)] rounded-card border border-line bg-surface p-0 text-[var(--fg)] shadow-soft backdrop:bg-purple-dark/50",
        size === "lg" ? "max-w-2xl" : "max-w-lg"
      )}
    >
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <h2 className="font-display text-lg">{title}</h2>
        <button onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-muted hover:bg-lavender-soft/40">
          <X className="size-5" />
        </button>
      </div>
      {/* Children mount only while open, so every open starts with a fresh form. */}
      <div className="max-h-[75svh] overflow-y-auto p-6">{open && children}</div>
    </dialog>
  );
}