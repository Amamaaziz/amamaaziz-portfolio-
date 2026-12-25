"use client";
import type { UseFormReturn } from "react-hook-form";
import { EntityManager, type Column } from "./EntityManager";
import { EntityForm } from "./EntityForm";
import { DateRangeFields, type DateRangeValues } from "./DateRangeFields";
import { LinesField, TagsField, TextField } from "./FormFields";
import { experienceSchema, type ExperienceInput } from "@/validations/content";
import { formatRange } from "@/lib/utils";
import type { AdminExperience } from "@/types/admin";

const columns: Column<AdminExperience>[] = [
  {
    header: "Role",
    cell: (r) => (
      <div>
        <p className="font-medium">{r.job_title}</p>
        <p className="text-xs text-muted">{r.company}</p>
      </div>
    ),
  },
  { header: "Period", cell: (r) => <span className="text-muted">{formatRange(r.start_date, r.end_date, r.is_current)}</span> },
];

export function ExperienceManager({ rows }: { rows: AdminExperience[] }) {
  return (
    <EntityManager<AdminExperience>
      entity="experience"
      singular="experience entry"
      rows={rows}
      columns={columns}
      toggles={[{ field: "is_visible", label: "Visible" }]}
      modalSize="lg"
      emptyText="No experience yet. Add your first role."
      rowName={(r) => `${r.job_title} at ${r.company}`}
      form={({ row, onDone }) => (
        <EntityForm<ExperienceInput>
          entity="experience"
          id={row?.id}
          schema={experienceSchema}
          submitLabel={row ? "Save changes" : "Add entry"}
          onSaved={onDone}
          onCancel={onDone}
          defaultValues={{
            company: row?.company ?? "",
            job_title: row?.job_title ?? "",
            location: row?.location ?? "",
            start_date: row?.start_date ?? "",
            end_date: row?.end_date ?? "",
            is_current: row?.is_current ?? false,
            description: row?.description ?? "",
            responsibilities: row?.responsibilities ?? [],
            technologies: row?.technologies ?? [],
          }}
        >
          {(f) => (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField form={f} name="job_title" label="Job title" />
                <TextField form={f} name="company" label="Company" />
              </div>
              <TextField form={f} name="location" label="Location" placeholder="Remote" />
              <DateRangeFields form={f as unknown as UseFormReturn<DateRangeValues>} currentLabel="I currently work here" />
              <TextField form={f} name="description" label="Description" textarea rows={3} />
              <LinesField form={f} name="responsibilities" label="Responsibilities" hint="One per line." />
              <TagsField form={f} name="technologies" label="Technologies used" hint="Type a technology and press Enter." />
            </>
          )}
        </EntityForm>
      )}
    />
  );
}