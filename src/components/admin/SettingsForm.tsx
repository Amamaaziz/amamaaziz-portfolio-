"use client";
import { EntityForm } from "./EntityForm";
import { Field, TextField, inputClass } from "./FormFields";
import { ImageUploadField } from "./ImageUploadField";
import { THEME_CHOICES, settingsSchema, type SettingsInput } from "@/validations/content";
import type { AdminSettings } from "@/types/admin";

const THEME_LABELS: Record<(typeof THEME_CHOICES)[number], string> = {
  system: "Follow the visitor's device",
  light: "Light",
  dark: "Dark",
};

export function SettingsForm({ initial }: { initial: AdminSettings | null }) {
  const saved = initial?.theme_settings?.default_theme;
  const theme = THEME_CHOICES.find((t) => t === saved) ?? "system";

  return (
    <EntityForm<SettingsInput>
      entity="settings"
      schema={settingsSchema}
      submitLabel="Save settings"
      defaultValues={{
        site_title: initial?.site_title ?? "Portfolio",
        site_description: initial?.site_description ?? "",
        logo_url: initial?.logo_url ?? "",
        favicon_url: initial?.favicon_url ?? "",
        footer_text: initial?.footer_text ?? "",
        theme_settings: { default_theme: theme },
      }}
    >
      {(f) => (
        <>
          <TextField form={f} name="site_title" label="Website title" hint="Shown in the navbar, the browser tab, and the footer." />
          <TextField form={f} name="site_description" label="Website description" textarea rows={3} />
          <div className="grid gap-6 sm:grid-cols-2">
            <ImageUploadField
              form={f}
              name="logo_url"
              kind="site"
              label="Website logo"
              aspect="icon"
              hint="Square logo shown in the navbar. Max 1 MB."
            />
            <ImageUploadField
              form={f}
              name="favicon_url"
              kind="site"
              label="Favicon"
              aspect="icon"
              hint="ICO, PNG, or SVG icon. Max 1 MB."
            />
          </div>
          <TextField form={f} name="footer_text" label="Footer text" textarea rows={3} />
          <Field
            label="Default theme"
            htmlFor="default_theme"
            error={f.formState.errors.theme_settings?.default_theme?.message}
            hint="What new visitors see. Visitors who use the theme toggle keep their own choice."
          >
            <select id="default_theme" className={inputClass} {...f.register("theme_settings.default_theme")}>
              {THEME_CHOICES.map((t) => <option key={t} value={t}>{THEME_LABELS[t]}</option>)}
            </select>
          </Field>
          <p className="text-xs text-muted">Social links are managed under Social Links.</p>
        </>
      )}
    </EntityForm>
  );
}