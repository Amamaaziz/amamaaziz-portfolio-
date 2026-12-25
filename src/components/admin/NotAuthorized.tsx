import Link from "next/link";
import { logoutAction } from "@/actions/auth";

export function NotAuthorized({ email }: { email?: string }) {
  return (
    <main className="grid min-h-svh place-items-center px-5">
      <div className="max-w-md rounded-card border border-line bg-surface p-8 text-center shadow-soft">
        <h1 className="font-display text-2xl">No admin access</h1>
        <p className="mt-3 text-sm text-muted">
          {email ? `${email} is signed in, but isn't` : "This account isn't"} an administrator.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <form action={logoutAction}>
            <button className="rounded-full bg-purple-deep px-6 py-2.5 text-sm font-medium text-white hover:bg-purple-dark">
              Sign out
            </button>
          </form>
          <Link href="/" className="rounded-full border border-line px-6 py-2.5 text-sm text-muted hover:border-lavender">
            Back to site
          </Link>
        </div>
      </div>
    </main>
  );
}