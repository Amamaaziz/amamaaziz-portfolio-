"use client";
import { Controller, useFieldArray, type UseFormReturn } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { EntityForm } from "./EntityForm";
import { Field, TagInput, TextField, inputClass } from "./FormFields";
import { aboutSchema, type AboutInput } from "@/validations/content";
import type { AdminProfile } from "@/types/admin";

function AboutFields({ form }: { form: UseFormReturn<AboutInput> }) {
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "stats" });
  const errors = form.formState.errors;

  return (
    <>
      <TextField form={form} name="bio" label="Biography" textarea rows={9} hint="Separate paragraphs with a blank line." />

      <Field label="Personal interests" htmlFor="interests" error={errors.about_interests?.message}>
        <Controller
          control={form.control}
          name="about_interests"
          render={({ field }) => <TagInput id="interests" value={field.value} onChange={field.onChange} />}
        />
      </Field>

      <fieldset className="space-y-3">
        <legend className="mb-1.5 text-sm font-medium">Animated statistics</legend>
        {fields.map((f, i) => (
          <div key={f.id} className="grid grid-cols-[1fr_6rem_4.5rem_auto] items-start gap-2">
            <div>
              <input aria-label={`Statistic ${i + 1} label`} placeholder="Projects" className={inputClass} {...form.register(`stats.${i}.label`)} />
              {errors.stats?.[i]?.label && <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.stats[i]?.label?.message}</p>}
            </div>
            <div>
              <input aria-label={`Statistic ${i + 1} value`} type="number" className={inputClass} {...form.register(`stats.${i}.value`, { valueAsNumber: true })} />
              {errors.stats?.[i]?.value && <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.stats[i]?.value?.message}</p>}
            </div>
            <input aria-label={`Statistic ${i + 1} suffix`} placeholder="+" className={inputClass} {...form.register(`stats.${i}.suffix`)} />
            <button type="button" aria-label={`Remove statistic ${i + 1}`} onClick={() => remove(i)}
              className="rounded-lg p-2.5 text-muted hover:text-red-600">
              <Trash2 className="size-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          disabled={fields.length >= 8}
          onClick={() => append({ label: "", value: 0, suffix: "" })}
          className="inline-flex items-center gap-1 text-sm text-purple-deep hover:underline disabled:opacity-50 dark:text-lavender"
        >
          <Plus className="size-4" /> Add statistic
        </button>
        {errors.stats?.message && <p role="alert" className="text-xs text-red-600 dark:text-red-400">{errors.stats.message}</p>}
      </fieldset>
    </>
  );
}

export function AboutForm({ initial }: { initial: AdminProfile | null }) {
  return (
    <EntityForm<AboutInput>
      entity="about"
      schema={aboutSchema}
      submitLabel="Save about section"
      defaultValues={{
        bio: initial?.bio ?? "",
        about_interests: initial?.about_interests ?? [],
        stats: (initial?.stats ?? []).map((s) => ({ label: s.label, value: s.value, suffix: s.suffix ?? "" })),
      }}
    >
      {(f) => <AboutFields form={f} />}
    </EntityForm>
  );
}