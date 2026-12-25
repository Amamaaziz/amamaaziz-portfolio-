"use client";
import { EntityManager, type Column } from "./EntityManager";
import { EntityForm } from "./EntityForm";
import { CheckboxField, TextField } from "./FormFields";
import { ImageUploadField } from "./ImageUploadField";
import { certificationSchema, type CertificationInput } from "@/validations/content";
import { formatMonthYear } from "@/lib/utils";
import type { AdminCertification } from "@/types/admin";

const columns: Column<AdminCertification>[] = [
  {
    header: "Title",
    cell: (r) => (
      <div className="flex items-center gap-3">
        {r.image_url && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={r.image_url} alt="" className="h-10 w-14 shrink-0 rounded-lg object-cover" />
        )}
        <div>
          <p className="font-medium">{r.title}</p>
          <p className="text-xs text-muted">{r.issuer}</p>
        </div>
      </div>
    ),
  },
  { header: "Type", cell: (r) => <span className="text-muted">{r.is_achievement ? "Achievement" : "Certificate"}</span> },
  { header: "Issued", cell: (r) => <span className="text-muted">{formatMonthYear(r.issue_date)}</span> },
];

export function CertificationsManager({ rows }: { rows: AdminCertification[] }) {
  return (
    <EntityManager<AdminCertification>
      entity="certifications"
      singular="certification"
      rows={rows}
      columns={columns}
      toggles={[{ field: "is_visible", label: "Visible" }]}
      emptyText="No certifications or achievements yet."
      rowName={(r) => r.title}
      form={({ row, onDone }) => (
        <EntityForm<CertificationInput>
          entity="certifications"
          id={row?.id}
          schema={certificationSchema}
          submitLabel={row ? "Save changes" : "Add certification"}
          onSaved={onDone}
          onCancel={onDone}
          defaultValues={{
            title: row?.title ?? "",
            issuer: row?.issuer ?? "",
            issue_date: row?.issue_date ?? "",
            credential_url: row?.credential_url ?? "",
            image_url: row?.image_url ?? "",
            description: row?.description ?? "",
            is_achievement: row?.is_achievement ?? false,
          }}
        >
          {(f) => (
            <>
              <TextField form={f} name="title" label="Title" />
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField form={f} name="issuer" label="Issuing organization" />
                <TextField form={f} name="issue_date" label="Issue date" type="date" />
              </div>
              <TextField form={f} name="credential_url" label="Credential URL" placeholder="https://" />
              <TextField form={f} name="description" label="Description" textarea rows={3} />
              <ImageUploadField
                form={f}
                name="image_url"
                kind="certificate"
                label="Certificate image"
                aspect="video"
                hint="Optional badge or certificate image. Max 5 MB."
              />
              <CheckboxField label="This is an achievement (not a certificate)" {...f.register("is_achievement")} />
            </>
          )}
        </EntityForm>
      )}
    />
  );
}