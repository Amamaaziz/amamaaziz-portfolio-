"use client";
import { EntityForm } from "./EntityForm";
import { TextField } from "./FormFields";
import { ImageUploadField } from "./ImageUploadField";
import { profileSchema, type ProfileInput } from "@/validations/content";
import type { AdminProfile } from "@/types/admin";

export function ProfileForm({ initial }: { initial: AdminProfile | null }) {
  return (
    <EntityForm<ProfileInput>
      entity="profile"
      schema={profileSchema}
      submitLabel="Save profile"
      defaultValues={{
        full_name: initial?.full_name ?? "",
        title: initial?.title ?? "",
        intro: initial?.intro ?? "",
        email: initial?.email ?? "",
        phone: initial?.phone ?? "",
        location: initial?.location ?? "",
        avatar_url: initial?.avatar_url ?? "",
      }}
    >
      {(f) => (
        <>
          <ImageUploadField
            form={f}
            name="avatar_url"
            kind="avatar"
            label="Profile picture"
            aspect="square"
            hint="Square portrait recommended. Max 2 MB (JPG, PNG, WebP)."
          />
          <TextField form={f} name="full_name" label="Full name" />
          <TextField form={f} name="title" label="Professional title" placeholder="Full-Stack Developer" />
          <TextField form={f} name="intro" label="Short introduction" textarea rows={3} hint="Shown in the hero section." />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField form={f} name="email" label="Email" type="email" />
            <TextField form={f} name="phone" label="Phone" />
          </div>
          <TextField form={f} name="location" label="Location" />
        </>
      )}
    </EntityForm>
  );
}