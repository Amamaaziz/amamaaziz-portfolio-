"use client";
import { EntityManager, type Column } from "./EntityManager";
import { EntityForm } from "./EntityForm";
import { Field, TextField, inputClass } from "./FormFields";
import { serviceSchema, type ServiceInput } from "@/validations/content";
import { SERVICE_ICON_NAMES } from "@/lib/constants";
import type { AdminService } from "@/types/admin";

const columns: Column<AdminService>[] = [
  { header: "Service", cell: (r) => <span className="font-medium">{r.title}</span> },
  { header: "Description", cell: (r) => <span className="block max-w-xs truncate text-muted">{r.description}</span> },
  { header: "Icon", cell: (r) => <span className="text-muted">{r.icon ?? "Sparkles"}</span> },
];

export function ServicesManager({ rows }: { rows: AdminService[] }) {
  return (
    <EntityManager<AdminService>
      entity="services"
      singular="service"
      rows={rows}
      columns={columns}
      toggles={[{ field: "is_visible", label: "Visible" }]}
      orderable
      emptyText="No services yet."
      rowName={(r) => r.title}
      form={({ row, onDone }) => (
        <EntityForm<ServiceInput>
          entity="services"
          id={row?.id}
          schema={serviceSchema}
          submitLabel={row ? "Save changes" : "Add service"}
          onSaved={onDone}
          onCancel={onDone}
          defaultValues={{
            title: row?.title ?? "",
            description: row?.description ?? "",
            icon: (SERVICE_ICON_NAMES as readonly string[]).includes(row?.icon ?? "")
              ? (row?.icon as ServiceInput["icon"])
              : "Sparkles",
            cta_label: row?.cta_label ?? "",
          }}
        >
          {(f) => (
            <>
              <TextField form={f} name="title" label="Title" />
              <TextField form={f} name="description" label="Description" textarea rows={3} />
              <Field label="Icon" htmlFor="icon" error={f.formState.errors.icon?.message}>
                <select id="icon" className={inputClass} {...f.register("icon")}>
                  {SERVICE_ICON_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </Field>
              <TextField form={f} name="cta_label" label="Button text" placeholder="Get in touch" hint="Leave empty to use “Get in touch”." />
            </>
          )}
        </EntityForm>
      )}
    />
  );
}