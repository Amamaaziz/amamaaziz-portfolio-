"use client";
import { EntityManager, type Column } from "./EntityManager";
import { EntityForm } from "./EntityForm";
import { CheckboxField, Field, TextField, inputClass } from "./FormFields";
import { ImageUploadField } from "./ImageUploadField";
import { skillSchema, type SkillInput } from "@/validations/content";
import { SKILL_CATEGORY_LABELS } from "@/lib/constants";
import type { SkillCategory } from "@/types";
import type { AdminSkill } from "@/types/admin";

const columns: Column<AdminSkill>[] = [
  {
    header: "Name",
    cell: (r) => (
      <div className="flex items-center gap-3">
        {r.icon_url ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={r.icon_url} alt="" className="size-7 rounded-lg object-contain" />
        ) : (
          <span className="grid size-7 place-items-center rounded-lg bg-lavender-soft/50 text-xs font-medium text-purple-deep dark:bg-purple-dark dark:text-lavender">
            {r.name.charAt(0)}
          </span>
        )}
        <span className="font-medium">{r.name}</span>
      </div>
    ),
  },
  { header: "Category", cell: (r) => <span className="text-muted">{SKILL_CATEGORY_LABELS[r.category]}</span> },
  {
    header: "Level",
    cell: (r) => (
      <div className="flex items-center gap-3">
        <div className="h-2 w-24 overflow-hidden rounded-full bg-lavender-soft/50 dark:bg-purple-dark">
          <div className="h-full rounded-full bg-lavender-gradient" style={{ width: `${r.proficiency}%` }} />
        </div>
        <span className="text-xs text-muted">{r.proficiency}%</span>
      </div>
    ),
  },
];

export function SkillsManager({ rows }: { rows: AdminSkill[] }) {
  return (
    <EntityManager<AdminSkill>
      entity="skills"
      singular="skill"
      rows={rows}
      columns={columns}
      toggles={[{ field: "is_visible", label: "Visible" }]}
      orderable
      emptyText="No skills yet. Add your first skill."
      rowName={(r) => r.name}
      form={({ row, onDone }) => (
        <EntityForm<SkillInput>
          entity="skills"
          id={row?.id}
          schema={skillSchema}
          submitLabel={row ? "Save changes" : "Add skill"}
          onSaved={onDone}
          onCancel={onDone}
          defaultValues={{
            name: row?.name ?? "",
            category: row?.category ?? "frontend",
            proficiency: row?.proficiency ?? 50,
            icon_url: row?.icon_url ?? "",
            is_visible: row?.is_visible ?? true,
          }}
        >
          {(f) => (
            <>
              <TextField form={f} name="name" label="Skill name" />
              <Field label="Category" htmlFor="category" error={f.formState.errors.category?.message}>
                <select id="category" className={inputClass} {...f.register("category")}>
                  {(Object.keys(SKILL_CATEGORY_LABELS) as SkillCategory[]).map((c) => (
                    <option key={c} value={c}>{SKILL_CATEGORY_LABELS[c]}</option>
                  ))}
                </select>
              </Field>
              <TextField form={f} name="proficiency" label="Proficiency (0 to 100)" number />
              <ImageUploadField
                form={f}
                name="icon_url"
                kind="site"
                label="Icon (optional)"
                aspect="icon"
                hint="Square SVG, PNG, or WebP icon. Max 1 MB."
              />
              <CheckboxField label="Show on the public site" {...f.register("is_visible")} />
            </>
          )}
        </EntityForm>
      )}
    />
  );
}