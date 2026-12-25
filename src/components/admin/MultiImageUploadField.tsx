"use client";
import { useRef, useState } from "react";
import { Controller, type FieldValues, type Path, type UseFormReturn } from "react-hook-form";
import { ArrowLeft, ArrowRight, ImagePlus, Loader2, Trash2 } from "lucide-react";
import { uploadFile } from "@/lib/upload-client";
import { UPLOAD_KINDS, type UploadKind } from "@/lib/storage";
import { Field } from "./FormFields";

interface Props<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: Path<T>;
  kind: UploadKind;
  label: string;
  hint?: string;
  max?: number;
}

export function MultiImageUploadField<T extends FieldValues>({
  form,
  name,
  kind,
  label,
  hint,
  max = 10,
}: Props<T>) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const id = String(name);
  const rule = UPLOAD_KINDS[kind];
  const maxMb = rule.maxBytes / (1024 * 1024);
  const errors = form.formState.errors as Record<string, { message?: string } | undefined>;
  const fieldError = uploadError ?? errors[id]?.message;

  return (
    <Field
      label={label}
      htmlFor={id}
      error={fieldError}
      hint={hint ?? `Up to ${max} images, max ${maxMb} MB each (JPG, PNG, WebP).`}
    >
      <Controller
        control={form.control}
        name={name}
        render={({ field }) => {
          const urls: string[] = Array.isArray(field.value) ? field.value : [];

          const handleFiles = async (fileList: FileList | null) => {
            if (!fileList?.length) return;
            setUploadError(null);
            const remaining = max - urls.length;
            if (remaining <= 0) {
              setUploadError(`Maximum ${max} images allowed.`);
              return;
            }
            const files = Array.from(fileList).slice(0, remaining);
            setUploading(true);
            try {
              const added: string[] = [];
              const failures: string[] = [];
              for (const file of files) {
                const res = await uploadFile(kind, file);
                if ("error" in res) failures.push(`${file.name}: ${res.error}`);
                else added.push(res.url);
              }
              if (added.length) field.onChange([...urls, ...added]);
              if (failures.length) setUploadError(failures[0]);
            } finally {
              setUploading(false);
              if (inputRef.current) inputRef.current.value = "";
            }
          };

          const move = (index: number, dir: -1 | 1) => {
            const next = [...urls];
            const target = index + dir;
            if (target < 0 || target >= next.length) return;
            [next[index], next[target]] = [next[target], next[index]];
            field.onChange(next);
          };

          const remove = (index: number) => {
            field.onChange(urls.filter((_, i) => i !== index));
          };

          return (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {urls.map((url, i) => (
                  <div
                    key={url}
                    className="group relative aspect-video overflow-hidden rounded-xl border border-line bg-lavender-soft/20 dark:bg-purple-dark/40"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={url} alt={`Gallery image ${i + 1}`} className="size-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-purple-dark/75 p-1.5 opacity-95 transition sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                      <div className="flex gap-1">
                        <button
                          type="button"
                          aria-label="Move image left"
                          disabled={i === 0}
                          onClick={() => move(i, -1)}
                          className="rounded-md bg-white/15 p-1 text-white hover:bg-white/25 disabled:opacity-30"
                        >
                          <ArrowLeft className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label="Move image right"
                          disabled={i === urls.length - 1}
                          onClick={() => move(i, 1)}
                          className="rounded-md bg-white/15 p-1 text-white hover:bg-white/25 disabled:opacity-30"
                        >
                          <ArrowRight className="size-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        aria-label="Remove image"
                        onClick={() => remove(i)}
                        className="rounded-md bg-red-500/80 p-1 text-white hover:bg-red-600"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                {urls.length < max && (
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => inputRef.current?.click()}
                    className="flex aspect-video flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-line bg-surface text-xs text-muted transition hover:border-lavender hover:text-purple-deep disabled:opacity-60 dark:hover:text-lavender"
                  >
                    {uploading ? (
                      <>
                        <Loader2 className="size-5 animate-spin" aria-hidden />
                        Uploading…
                      </>
                    ) : (
                      <>
                        <ImagePlus className="size-5" aria-hidden />
                        Add images
                      </>
                    )}
                  </button>
                )}
              </div>

              <input
                ref={inputRef}
                id={id}
                type="file"
                multiple
                accept={rule.mimes.join(",")}
                className="sr-only"
                onChange={(e) => handleFiles(e.target.files)}
              />
            </div>
          );
        }}
      />
    </Field>
  );
}
