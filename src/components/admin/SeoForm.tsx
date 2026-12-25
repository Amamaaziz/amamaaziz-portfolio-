"use client";
import { EntityForm } from "./EntityForm";
import { TagsField, TextField } from "./FormFields";
import { ImageUploadField } from "./ImageUploadField";
import { seoSchema, type SeoInput } from "@/validations/content";
import type { AdminSettings } from "@/types/admin";

export function SeoForm({ initial }: { initial: AdminSettings | null }) {
  return (
    <EntityForm<SeoInput>
      entity="seo"
      schema={seoSchema}
      submitLabel="Save SEO settings"
      defaultValues={{
        seo_title: initial?.seo_title ?? "",
        seo_description: initial?.seo_description ?? "",
        seo_keywords: initial?.seo_keywords ?? [],
        og_image_url: initial?.og_image_url ?? "",
      }}
    >
      {(f) => (
        <>
          <TextField
            form={f}
            name="seo_title"
            label="SEO title"
            hint="The title on the home page and in search results. Aim for 60 characters or fewer. Leave empty to use the website title."
          />
          <TextField
            form={f}
            name="seo_description"
            label="SEO description"
            textarea
            rows={3}
            hint="Up to 160 characters. Leave empty to use the website description."
          />
          <TagsField form={f} name="seo_keywords" label="Keywords" hint="Type a keyword and press Enter." />
          <ImageUploadField
            form={f}
            name="og_image_url"
            kind="site"
            label="Open Graph / social share image"
            aspect="wide"
            hint="Recommended 1200×630 px. Max 1 MB."
          />
        </>
      )}
    </EntityForm>
  );
}