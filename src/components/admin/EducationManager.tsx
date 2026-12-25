"use client";
import type { UseFormReturn } from "react-hook-form";
import { EntityManager, type Column } from "./EntityManager";
import { EntityForm } from "./EntityForm";
import { DateRangeFields, type DateRangeValues } from "./DateRangeFields";
import { LinesField, TextField } from "./FormFields";
import { educationSchema, type EducationInput } from "@/validations/content";
import { formatRange } from "@/lib/utils";
import type { AdminEducation } from "@/types/admin";

const columns: Column<AdminEducation>[] = [
  {
    header: "Degree",
    cell: (r) => (
      <div>
        <p className="font-medium">{r.degree}</p>
        <p className="text-xs text-muted">{r.institution}</p>
      </div>
    ),
  },
  { header: "Period", cell: (r) => <span className="text-muted">{formatRange(r.start_date, r.end_date, r.is_current)}</span> },
];

export function EducationManager({ rows }: { rows: AdminEducation[] }) {
  return (
    <EntityManager<AdminEducation>
      entity="education"
      singular="education entry"
      rows={rows}
      columns={columns}
      toggles={[{ field: "is_visible", label: "Visible" }]}
      emptyText="No education yet. Add your first entry."
      rowName={(r) => r.degree}
      form={({ row, onDone }) => (
        <EntityForm<EducationInput>
          entity="education"
          id={row?.id}
          schema={educationSchema}
          submitLabel={row ? "Save changes" : "Add entry"}
          onSaved={onDone}
          onCancel={onDone}
          defaultValues={{
            degree: row?.degree ?? "",
            institution: row?.institution ?? "",
            start_date: row?.start_date ?? "",
            end_date: row?.end_date ?? "",
            is_current: row?.is_current ?? false,
            grade: row?.grade ?? "",
            achievements: row?.achievements ?? [],
          }}
        >
          {(f) => (
            <>
              <TextField form={f} name="degree" label="Degree" placeholder="BS Computer Science" />
              <TextField form={f} name="institution" label="University / institution" />
              <DateRangeFields form={f as unknown as UseFormReturn<DateRangeValues>} currentLabel="I'm currently studying here" />
              <TextField form={f} name="grade" label="CGPA or grade" placeholder="CGPA 3.5 / 4.0" />
              <LinesField form={f} name="achievements" label="Academic accomplishments" hint="One per line." />
            </>
          )}
        </EntityForm>
      )}
    />
  );
}