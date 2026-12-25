"use client";
import { motion } from "motion/react";

export function AnimatedProgress({ value, label }: { value: number; label: string }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      className="mt-4 h-2 overflow-hidden rounded-full bg-lavender-soft/50 dark:bg-purple-dark"
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: `${clamped}%`, transformOrigin: "left" }}
        className="h-full rounded-full bg-lavender-gradient"
      />
    </div>
  );
}
