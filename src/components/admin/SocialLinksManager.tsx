"use client";
import { EntityManager, type Column } from "./EntityManager";
import { EntityForm } from "./EntityForm";
import { CheckboxField, TextField } from "./FormFields";
import { socialLinkSchema, type SocialLinkInput } from "@/validations/content";
import type { AdminSocialLink } from "@/types/admin";

const columns: Column<AdminSocialLink>[] = [
  { header: "Platform", cell: (r) => <span className="font-medium">{r.platform}</span> },
  { header: "URL", cell: (r) => <span className="block max-w-xs truncate text-muted">{r.url}</span> },
];

export function SocialLinksManager({ rows }: { rows: AdminSocialLink[] }) {
  return (
    <EntityManager<AdminSocialLink>
      entity="social_links"
      singular="social link"
      rows={rows}
      columns={columns}
      toggles={[{ field: "is_visible", label: "Visible" }]}
      orderable
      emptyText="No social links yet."
      rowName={(r) => r.platform}
      form={({ row, onDone }) => (
        <EntityForm<SocialLinkInput>
          entity="social_links"
          id={row?.id}
          schema={socialLinkSchema}
          submitLabel={row ? "Save changes" : "Add link"}
          onSaved={onDone}
          onCancel={onDone}
          defaultValues={{ platform: row?.platform ?? "", url: row?.url ?? "", is_visible: row?.is_visible ?? true }}
        >
          {(f) => (
            <>
              <TextField form={f} name="platform" label="Platform" placeholder="GitHub" />
              <TextField form={f} name="url" label="URL" placeholder="https://github.com/yourname" hint="Use https://… or mailto:you@example.com" />
              <CheckboxField label="Show on the public site" {...f.register("is_visible")} />
            </>
          )}
        </EntityForm>
      )}
    />
  );
}