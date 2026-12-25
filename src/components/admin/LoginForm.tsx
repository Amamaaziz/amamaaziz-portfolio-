"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { credentialsSchema, type Credentials } from "@/validations/auth";
import { loginAction } from "@/actions/auth";

const field =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none transition placeholder:text-muted focus:border-lavender focus:ring-2 focus:ring-lavender/40";

export function LoginForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Credentials>({ resolver: zodResolver(credentialsSchema) });

  const onSubmit = async (values: Credentials) => {
    setServerError(null);
    const next = new URLSearchParams(window.location.search).get("next") ?? undefined;
    const res = await loginAction({ ...values, next });
    if (res?.error) setServerError(res.error); // on success the action redirects
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-card border border-line bg-surface p-6 shadow-soft sm:p-8"
    >
      {serverError && (
        <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300">
          {serverError}
        </p>
      )}
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label>
        <input id="email" type="email" autoComplete="username" className={field}
          aria-invalid={!!errors.email} aria-describedby="email-error" {...register("email")} />
        {errors.email && <p id="email-error" role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email.message}</p>}
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-medium">Password</label>
        <input id="password" type="password" autoComplete="current-password" className={field}
          aria-invalid={!!errors.password} aria-describedby="password-error" {...register("password")} />
        {errors.password && <p id="password-error" role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.password.message}</p>}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-purple-deep px-6 py-3 text-sm font-medium text-white shadow-soft transition hover:bg-purple-dark disabled:opacity-60"
      >
        {isSubmitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}