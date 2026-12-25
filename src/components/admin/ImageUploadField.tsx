"use client";
import { useRef, useState } from "react";
import { Controller, type FieldValues, type Path, type UseFormReturn } from "react-hook-form";
import { ImagePlus, Loader2, Trash2, UploadCloud } from "lucide-react";
import { uploadFile } from "@/lib/upload-client";
import { UPLOAD_KINDS, type UploadKind } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { Field } from "./FormFields";

interface Props<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: Path<T>;
  kind: UploadKind;
  label: string;
  hint?: string;
  aspect?: "square" | "video" | "wide" | "icon";
}

const aspectClasses = {
  square: "aspect-square w-36",
  icon: "size-20",
  video: "aspect-video w-full max-w-sm",
  wide: "aspect-[1200/630] w-full max-w-sm",
};

export function ImageUploadField<T extends FieldValues>({
  form,
  name,
  kind,
  label,
  hint,
  aspect = "video",
}: Props<T>) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const id = String(name);
  const rule = UPLOAD_KINDS[kind];
  const maxMb = rule.maxBytes / (1024 * 1024);
  const errors = form.formState.errors as Record<string, { message?: string } | undefined>;
  const fieldError = uploadError ?? errors[id]?.message;

  const defaultHint = hint ?? `Max ${maxMb} MB. ${rule.mimes.map((m) => m.split("/")[1].replace("svg+xml", "SVG").replace("x-icon", "ICO").toUpperCase()).join(", ")}.`;

  return (
    <Field label={label} htmlFor={id} error={fieldError} hint={defaultHint}>
      <Controller
        control={form.control}
        name={name}
        render={({ field }) => {
          const url = typeof field.value === "string" ? field.value : "";

          const handleFile = async (file?: File) => {
            if (!file) return;
            setUploadError(null);
            setUploading(true);
            try {
              const res = await uploadFile(kind, file);
              if ("error" in res) {
                setUploadError(res.error);
              } else {
                field.onChange(res.url);
                form.clearErrors(name);
              }
            } finally {
              setUploading(false);
              if (inputRef.current) inputRef.current.value = "";
            }
          };

          return (
            <div className="flex flex-wrap items-start gap-4">
              {url ? (
                <div
                  className={cn(
                    "relative shrink-0 overflow-hidden rounded-2xl border border-line bg-lavender-soft/20 dark:bg-purple-dark/40",
                    aspectClasses[aspect]
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={label}
                    className={cn(
                      "size-full",
                      aspect === "icon" ? "object-contain p-2" : "object-cover"
                    )}
                  />
                </div>
              ) : (
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => inputRef.current?.click()}
                  className={cn(
                    "grid shrink-0 place-items-center rounded-2xl border-2 border-dashed border-line bg-surface text-muted transition hover:border-lavender hover:text-purple-deep dark:hover:text-lavender",
                    aspectClasses[aspect]
                  )}
                >
                  {uploading ? (
                    <Loader2 className="size-6 animate-spin" aria-hidden />
                  ) : (
                    <ImagePlus className="size-6" aria-hidden />
                  )}
                </button>
              )}

              <div className="flex flex-col gap-2">
                <input
                  ref={inputRef}
                  id={id}
                  type="file"
                  accept={rule.mimes.join(",")}
                  className="sr-only"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => inputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium transition hover:border-lavender hover:text-purple-deep disabled:opacity-60 dark:hover:text-lavender"
                >
                  {uploading ? (
                    <><Loader2 className="size-3.5 animate-spin" /> Uploading…</>
                  ) : (
                    <><UploadCloud className="size-3.5" /> {url ? "Replace image" : "Upload image"}</>
                  )}
                </button>
                {url && (
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => {
                      field.onChange("");
                      setUploadError(null);
                    }}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-red-600 transition hover:bg-red-500/10 disabled:opacity-60 dark:text-red-400"
                  >
                    <Trash2 className="size-3.5" /> Remove
                  </button>
                )}
              </div>
            </div>
          );
        }}
      />
    </Field>
  );
}
