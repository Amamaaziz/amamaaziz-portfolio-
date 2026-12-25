"use client";
import { useEffect } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import { CheckboxField, TextField } from "./FormFields";

export interface DateRangeValues {
  start_date: string;
  end_date: string;
  is_current: boolean;
}

export function DateRangeFields({
  form, currentLabel,
}: { form: UseFormReturn<DateRangeValues>; currentLabel: string }) {
  const isCurrent = useWatch({ control: form.control, name: "is_current" });

  useEffect(() => {
    if (isCurrent) form.setValue("end_date", "");
  }, [isCurrent, form]);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField form={form} name="start_date" label="Start date" type="date" />
        {!isCurrent && <TextField form={form} name="end_date" label="End date" type="date" />}
      </div>
      <CheckboxField label={currentLabel} {...form.register("is_current")} />
    </>
  );
}