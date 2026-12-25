"use client";
import { useState } from "react";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { X } from "lucide-react";
import { Controller } from "react-hook-form";

export const inputClass =
  "w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm outline-none transition placeholder:text-muted focus:border-lavender focus:ring-2 focus:ring-lavender/40";

interface FieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}

export function Field({ label, htmlFor, error, hint, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium">{label}</label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && <p id={`${htmlFor}-error`} role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}

interface TextFieldProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: Path<T>;
  label: string;
  type?: string;
  number?: boolean;
  textarea?: boolean;
  rows?: number;
  placeholder?: string;
  hint?: string;
}

export function TextField<T extends FieldValues>({
  form, name, label, type = "text", number, textarea, rows = 4, placeholder, hint,
}: TextFieldProps<T>) {
  const id = String(name);
  const errors = form.formState.errors as Record<string, { message?: string } | undefined>;
  const error = errors[id]?.message;
  const common = {
    id,
    className: inputClass,
    placeholder,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-error` : undefined,
    ...form.register(name, number ? { valueAsNumber: true } : undefined),
  };
  return (
    <Field label={label} htmlFor={id} error={error} hint={hint}>
      {textarea ? <textarea rows={rows} {...common} /> : <input type={number ? "number" : type} {...common} />}
    </Field>
  );
}

export function CheckboxField({ label, ...props }: { label: string } & React.ComponentProps<"input">) {
  return (
    <label className="flex items-center gap-3 text-sm">
      <input type="checkbox" className="size-4 accent-[#7052a0]" {...props} />
      {label}
    </label>
  );
}

interface TagInputProps {
  id: string;
  value: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
}

export function TagInput({ id, value, onChange, placeholder }: TagInputProps) {
  const [draft, setDraft] = useState("");
  const add = () => {
    const t = draft.trim().replace(/,+$/, "").trim();
    if (t && !value.includes(t)) onChange([...value, t]);
    setDraft("");
  };
  return (
    <div className="flex flex-wrap gap-2 rounded-xl border border-line bg-surface p-2 focus-within:border-lavender focus-within:ring-2 focus-within:ring-lavender/40">
      {value.map((t) => (
        <span key={t} className="inline-flex items-center gap-1 rounded-full bg-lavender-soft/50 py-1 pl-3 pr-1 text-xs text-purple-deep dark:bg-purple-dark dark:text-lavender-soft">
          {t}
          <button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(value.filter((v) => v !== t))}
            className="rounded-full p-0.5 hover:bg-lavender/40">
            <X className="size-3" />
          </button>
        </span>
      ))}
      <input
        id={id}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            add();
          } else if (e.key === "Backspace" && !draft && value.length) {
            onChange(value.slice(0, -1));
          }
        }}
        onBlur={add}
        placeholder={placeholder ?? "Type and press Enter"}
        className="min-w-32 flex-1 bg-transparent px-2 py-1 text-sm outline-none placeholder:text-muted"
      />
    </div>
  );
}
export function LinesInput({
  id, value, onChange, placeholder, rows = 5,
}: { id: string; value: string[]; onChange: (v: string[]) => void; placeholder?: string; rows?: number }) {
  const [text, setText] = useState(value.join("\n"));
  return (
    <textarea
      id={id}
      rows={rows}
      value={text}
      placeholder={placeholder}
      className={inputClass}
      onChange={(e) => {
        setText(e.target.value);
        onChange(e.target.value.split("\n").map((l) => l.trim()).filter(Boolean));
      }}
    />
  );
}

interface ListFieldProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: Path<T>;
  label: string;
  hint?: string;
  placeholder?: string;
  rows?: number;
}

export function TagsField<T extends FieldValues>({ form, name, label, hint, placeholder }: ListFieldProps<T>) {
  const id = String(name);
  const errors = form.formState.errors as Record<string, { message?: string } | undefined>;
  return (
    <Field label={label} htmlFor={id} error={errors[id]?.message} hint={hint}>
      <Controller
        control={form.control}
        name={name}
        render={({ field }) => (
          <TagInput id={id} value={field.value ?? []} onChange={field.onChange} placeholder={placeholder} />
        )}
      />
    </Field>
  );
}

export function LinesField<T extends FieldValues>({ form, name, label, hint, placeholder, rows }: ListFieldProps<T>) {
  const id = String(name);
  const errors = form.formState.errors as Record<string, { message?: string } | undefined>;
  return (
    <Field label={label} htmlFor={id} error={errors[id]?.message} hint={hint}>
      <Controller
        control={form.control}
        name={name}
        render={({ field }) => (
          <LinesInput id={id} value={field.value ?? []} onChange={field.onChange} placeholder={placeholder} rows={rows} />
        )}
      />
    </Field>
  );
}