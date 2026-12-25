"use client";
import { useEffect } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import { EntityManager, type Column } from "./EntityManager";
import { EntityForm } from "./EntityForm";
import { CheckboxField, TagsField, TextField } from "./FormFields";
import { ImageUploadField } from "./ImageUploadField";
import { MultiImageUploadField } from "./MultiImageUploadField";
import { projectSchema, type ProjectInput } from "@/validations/content";
import { slugify } from "@/lib/utils";
import type { AdminProject } from "@/types/admin";

const columns: Column<AdminProject>[] = [
  {
    header: "Project",
    cell: (r) => (
      <div className="flex items-center gap-3">
        {r.thumbnail_url ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={r.thumbnail_url} alt="" className="h-10 w-16 shrink-0 rounded-lg object-cover" />
        ) : (
          <span className="grid h-10 w-16 shrink-0 place-items-center rounded-lg bg-lavender-gradient font-display text-sm text-white">
            {r.title.charAt(0)}
          </span>
        )}
        <div>
          <p className="font-medium">{r.title}</p>
          <p className="text-xs text-muted">/projects/{r.slug}</p>
        </div>
      </div>
    ),
  },
  { header: "Category", cell: (r) => <span className="text-muted">{r.category ?? "-"}</span> },
  { header: "Tech", cell: (r) => <span className="text-muted">{r.tech_stack.slice(0, 3).join(", ")}</span> },
];

function ProjectFields({ form, isNew }: { form: UseFormReturn<ProjectInput>; isNew: boolean }) {
  const title = useWatch({ control: form.control, name: "title" });
  const slugDirty = form.formState.dirtyFields.slug;

  // For a new project, keep the slug in step with the title until it is edited by hand.
  useEffect(() => {
    if (isNew && !slugDirty) form.setValue("slug", slugify(title ?? ""));
  }, [title, isNew, slugDirty, form]);

  return (
    <>
      <TextField form={form} name="title" label="Title" />
      <TextField
        form={form}
        name="slug"
        label="Slug"
        hint={isNew ? "Used in the project's web address. Must be unique." : "Changing the slug changes the project's web address."}
      />
      <TextField form={form} name="short_description" label="Short description" textarea rows={2} hint="Shown on project cards." />
      <TextField form={form} name="description" label="Full description" textarea rows={6} />
      <TextField form={form} name="category" label="Category" placeholder="Web App" />
      <TagsField form={form} name="tech_stack" label="Technology stack" hint="Type a technology and press Enter." />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField form={form} name="live_url" label="Live demo URL" placeholder="https://" />
        <TextField form={form} name="github_url" label="GitHub URL" placeholder="https://github.com/…" />
      </div>
      <div className="flex flex-wrap gap-6">
        <CheckboxField label="Featured project" {...form.register("is_featured")} />
        <CheckboxField label="Published (visible on the public site)" {...form.register("is_published")} />
      </div>
      <ImageUploadField
        form={form}
        name="thumbnail_url"
        kind="project"
        label="Cover thumbnail"
        aspect="video"
        hint="Shown on project cards and at the top of the project page. Max 5 MB."
      />
      <MultiImageUploadField
        form={form}
        name="images"
        kind="project"
        label="Project gallery images"
        max={10}
      />
    </>
  );
}

export function ProjectsManager({ rows }: { rows: AdminProject[] }) {
  return (
    <EntityManager<AdminProject>
      entity="projects"
      singular="project"
      rows={rows}
      columns={columns}
      toggles={[
        { field: "is_featured", label: "Featured" },
        { field: "is_published", label: "Published" },
      ]}
      orderable
      modalSize="lg"
      emptyText="No projects yet. Add your first project."
      rowName={(r) => r.title}
      form={({ row, onDone }) => (
        <EntityForm<ProjectInput>
          entity="projects"
          id={row?.id}
          schema={projectSchema}
          submitLabel={row ? "Save changes" : "Add project"}
          onSaved={onDone}
          onCancel={onDone}
          defaultValues={{
            title: row?.title ?? "",
            slug: row?.slug ?? "",
            short_description: row?.short_description ?? "",
            description: row?.description ?? "",
            category: row?.category ?? "",
            tech_stack: row?.tech_stack ?? [],
            thumbnail_url: row?.thumbnail_url ?? "",
            images: row?.images ?? [],
            live_url: row?.live_url ?? "",
            github_url: row?.github_url ?? "",
            is_featured: row?.is_featured ?? false,
            is_published: row?.is_published ?? false,
          }}
        >
          {(f) => <ProjectFields form={f} isNew={!row} />}
        </EntityForm>
      )}
    />
  );
}