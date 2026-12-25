"use client";
import { useState, useTransition } from "react";
import { useForm, type DefaultValues, type FieldValues, type Path, type Resolver, type UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { saveEntity } from "@/actions/content";

interface Props<T extends FieldValues> {
  entity: string;
  id?: string | null;
  schema: z.ZodType;
  defaultValues: DefaultValues<T>;
  submitLabel: string;
  onSaved?: () => void;
  onCancel?: () => void;
  children: (form: UseFormReturn<T>) => React.ReactNode;
}

export function EntityForm<T extends FieldValues>({
  entity, id, schema, defaultValues, submitLabel, onSaved, onCancel, children,
}: Props<T>) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, start] = useTransition();
  const form = useForm<T>({
    resolver: zodResolver(schema as never) as unknown as Resolver<T>,
    defaultValues,
  });

  const submit = form.handleSubmit((values) => {
    setServerError(null);
    setSaved(false);
    start(async () => {
      const res = await saveEntity(entity, id ?? null, values);
      if (res.ok) {
        setSaved(true);
        onSaved?.();
      } else {
        setServerError(res.error);
        for (const [key, message] of Object.entries(res.fieldErrors ?? {})) {
          form.setError(key as Path<T>, { message });
        }
      }
    });
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {serverError && (
        <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300">{serverError}</p>
      )}
      {saved && !onSaved && (
        <p role="status" className="rounded-xl bg-lavender-soft/50 p-3 text-sm text-purple-dark dark:bg-purple-dark dark:text-lavender-soft">
          Saved. Your public site has been updated.
        </p>
      )}
      {children(form)}
      <div className="flex justify-end gap-3">
        {onCancel && (
          <button type="button" onClick={onCancel}
            className="rounded-full border border-line px-6 py-2.5 text-sm text-muted transition hover:border-lavender">
            Cancel
          </button>
        )}
        <button type="submit" disabled={pending}
          className="rounded-full bg-purple-deep px-6 py-2.5 text-sm font-medium text-white shadow-soft transition hover:bg-purple-dark disabled:opacity-60">
          {pending ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}