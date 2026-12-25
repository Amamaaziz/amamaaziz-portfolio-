import Link from "next/link";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="relative grid min-h-svh place-items-center overflow-hidden px-5 py-12">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-10 size-80 rounded-full bg-lavender/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 size-96 rounded-full bg-lavender-soft/40 blur-3xl dark:bg-purple-deep/30" />
      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-purple-deep dark:text-lavender">Admin</p>
          <h1 className="mt-2 font-display text-4xl">Welcome back</h1>
          <p className="mt-2 text-muted">Sign in to manage your portfolio.</p>
        </div>
        <LoginForm />
        <p className="mt-6 text-center text-sm text-muted">
          <Link href="/" className="hover:text-purple-deep dark:hover:text-lavender">← Back to website</Link>
        </p>
      </div>
    </main>
  );
}