"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

interface Props {
  title: string;
  thumbnailUrl: string | null;
  images: string[];
}

export function ProjectGallery({ title, thumbnailUrl, images }: Props) {
  const slides = Array.from(
    new Set([thumbnailUrl, ...images].filter((u): u is string => Boolean(u)))
  );
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((i) => (i === null ? null : (i + 1) % slides.length));
      if (e.key === "ArrowLeft") setActive((i) => (i === null ? null : (i - 1 + slides.length) % slides.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, slides.length]);

  if (slides.length === 0) {
    return (
      <div className="grid aspect-video place-items-center rounded-card bg-lavender-gradient shadow-soft">
        <span className="font-display text-7xl text-white/90">{title.charAt(0)}</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => setActive(0)}
        className="group relative block aspect-video w-full overflow-hidden rounded-card border border-line bg-lavender-soft/20 shadow-soft"
        aria-label={`Open ${title} preview image`}
      >
        <Image
          src={slides[0]}
          alt={title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-purple-dark/70 px-3 py-1.5 text-xs text-white opacity-90 backdrop-blur-sm transition group-hover:bg-purple-dark">
          <Expand className="size-3.5" aria-hidden /> View
        </span>
      </button>

      {slides.length > 1 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {slides.slice(1).map((url, idx) => (
            <button
              key={url}
              type="button"
              onClick={() => setActive(idx + 1)}
              className="group relative aspect-video overflow-hidden rounded-2xl border border-line bg-lavender-soft/20"
              aria-label={`Open screenshot ${idx + 2} of ${title}`}
            >
              <Image
                src={url}
                alt={`${title} screenshot ${idx + 2}`}
                fill
                sizes="(max-width: 640px) 50vw, 22vw"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      )}

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image viewer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-purple-dark/90 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            aria-label="Close image viewer"
            onClick={() => setActive(null)}
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2.5 text-white transition hover:bg-white/25"
          >
            <X className="size-5" />
          </button>

          {slides.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((active - 1 + slides.length) % slides.length);
                }}
                className="absolute left-4 rounded-full bg-white/15 p-2.5 text-white transition hover:bg-white/25"
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((active + 1) % slides.length);
                }}
                className="absolute right-4 rounded-full bg-white/15 p-2.5 text-white transition hover:bg-white/25"
              >
                <ChevronRight className="size-6" />
              </button>
            </>
          )}

          <div
            className="relative h-[80vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={slides[active]}
              alt={`${title} image ${active + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {slides.length > 1 && (
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/15 px-3 py-1 text-xs text-white">
              {active + 1} / {slides.length}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
