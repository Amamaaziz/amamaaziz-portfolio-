"use client";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { KeyRound, Loader2 } from "lucide-react";
import { changePasswordAction } from "@/actions/auth";
import { changePasswordSchema, type ChangePasswordInput } from "@/validations/auth";
import { Field, inputClass } from "./FormFields";

export function ChangePasswordForm() {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onSubmit = (values: ChangePasswordInput) => {
    setStatus("idle");
    setServerError(null);
    start(async () => {
      const res = await changePasswordAction(values);
      if (res.ok) {
        setStatus("ok");
        reset();
      } else {
        setStatus("error");
        setServerError(res.error);
        for (const [key, message] of Object.entries(res.fieldErrors ?? {})) {
          setError(key as keyof ChangePasswordInput, { message });
        }
      }
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-card border border-line bg-surface p-6 shadow-soft"
    >
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-lavender-soft/60 text-purple-deep dark:bg-purple-dark dark:text-lavender">
          <KeyRound className="size-5" aria-hidden />
        </span>
        <div>
          <h2 className="font-display text-lg">Change password</h2>
          <p className="text-xs text-muted">Choose a strong password of at least 8 characters.</p>
        </div>
      </div>

      {status === "ok" && (
        <p role="status" className="rounded-xl bg-lavender-soft/50 p-3 text-sm text-purple-dark dark:bg-purple-dark dark:text-lavender-soft">
          Password updated successfully.
        </p>
      )}

      {status === "error" && serverError && (
        <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300">
          {serverError}
        </p>
      )}

      <Field label="New password" htmlFor="password" error={errors.password?.message}>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          className={inputClass}
          aria-invalid={!!errors.password}
          {...register("password")}
        />
      </Field>

      <Field label="Confirm new password" htmlFor="confirmPassword" error={errors.confirmPassword?.message}>
        <input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          className={inputClass}
          aria-invalid={!!errors.confirmPassword}
          {...register("confirmPassword")}
        />
      </Field>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-2 rounded-full bg-purple-deep px-6 py-2.5 text-sm font-medium text-white shadow-soft transition hover:bg-purple-dark disabled:opacity-60"
      >
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
        {pending ? "Updating…" : "Update password"}
      </button>
    </form>
  );
}
