"use client";
import { motion } from "motion/react";

export function FloatingShapes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle editorial dot grid with soft radial fade */}
      <div className="hero-grid absolute inset-0 opacity-45 dark:opacity-25" />

      {/* GPU-composited ambient aurora blobs */}
      <motion.div
        animate={{ x: [0, 36, -18, 0], y: [0, -24, 18, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-28 top-6 size-[26rem] rounded-full bg-[radial-gradient(circle,rgba(185,165,232,0.45)_0%,rgba(216,201,240,0.12)_55%,transparent_75%)] will-change-transform dark:bg-[radial-gradient(circle,rgba(185,165,232,0.22)_0%,rgba(112,82,160,0.12)_55%,transparent_75%)]"
      />
      <motion.div
        animate={{ x: [0, -34, 18, 0], y: [0, 26, -20, 0], scale: [1, 0.94, 1.1, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-28 -bottom-10 size-[32rem] rounded-full bg-[radial-gradient(circle,rgba(112,82,160,0.28)_0%,rgba(185,165,232,0.18)_50%,transparent_75%)] will-change-transform dark:bg-[radial-gradient(circle,rgba(112,82,160,0.38)_0%,rgba(53,35,79,0.2)_55%,transparent_75%)]"
      />
      <motion.div
        animate={{ x: [0, 22, -14, 0], y: [0, 18, -18, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/3 top-1/4 size-[20rem] rounded-full bg-[radial-gradient(circle,rgba(216,201,240,0.4)_0%,transparent_70%)] will-change-transform dark:bg-[radial-gradient(circle,rgba(185,165,232,0.12)_0%,transparent_70%)]"
      />

      {/* Cinematic geometric accents */}
      <motion.div
        animate={{ y: [0, -14, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[11%] top-[16%] hidden size-11 rounded-2xl border border-lavender/45 bg-surface/40 shadow-soft backdrop-blur-sm lg:block"
      />
      <motion.div
        animate={{ y: [0, 12, 0], rotate: [0, -14, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[18%] left-[9%] hidden size-7 rounded-full border border-purple-deep/25 bg-lavender/35 backdrop-blur-sm lg:block"
      />
      <motion.div
        animate={{ opacity: [0.25, 0.7, 0.25], scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[24%] bottom-[22%] hidden size-2.5 rounded-full bg-purple-deep/40 dark:bg-lavender/50 lg:block"
      />
    </div>
  );
}
