"use client";
import { useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <Container className="flex min-h-[70svh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-purple-deep dark:text-lavender">
        Something went wrong
      </p>
      <h1 className="mt-3 font-display text-4xl">Unable to load this page</h1>
      <p className="mt-3 max-w-md text-muted">
        An unexpected error occurred. Please try again, or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-purple-deep px-6 py-2.5 text-sm font-medium text-white shadow-soft transition hover:bg-purple-dark"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-line bg-surface px-6 py-2.5 text-sm transition hover:border-lavender hover:text-purple-deep dark:hover:text-lavender"
        >
          Back to home
        </Link>
      </div>
    </Container>
  );
}
