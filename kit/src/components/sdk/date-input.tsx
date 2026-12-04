// ui-craft: segmented date and time inputs on the UI SDK behavior (beta), styled like kit fields. Wraps @ui-sdk/react/date-input and time-input (Apache-2.0, Vercel); locale order, typing, stepping and pasting come from the SDK.
import * as React from "react";
import { DateInput as SdkDateInput } from "@ui-sdk/react/date-input";
import { TimeInput as SdkTimeInput } from "@ui-sdk/react/time-input";
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/react/field";
import { cn } from "@/lib/utils";

export { DateInput as DateInputRoot, DateInputSegment } from "@ui-sdk/react/date-input";
export { TimeInput as TimeInputRoot, TimeInputSegment } from "@ui-sdk/react/time-input";

const box = cn(
  "flex h-9 w-full items-center rounded-md border border-line bg-surface px-3 text-sm tabular-nums text-fg",
  "transition-[border-color,box-shadow] duration-150 hover:border-line-strong",
  "focus-within:border-fg-muted focus-within:ring-4 focus-within:ring-ring",
  "data-[invalid]:border-ink-red/50 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60",
  // segments: the SDK renders them; style by data-slot / data-type
  "[&_[data-slot$=-segment]]:rounded-sm [&_[data-slot$=-segment]]:px-0.5 [&_[data-slot$=-segment]]:outline-none",
  "[&_[data-slot$=-segment]:focus]:bg-primary [&_[data-slot$=-segment]:focus]:text-primary-fg",
  "[&_[data-slot$=-segment][data-empty]]:text-fg-subtle [&_[data-type=literal]]:text-fg-subtle",
);

interface FieldWrap {
  label?: string;
  description?: string;
  error?: string;
  className?: string;
}

export interface DateFieldProps extends Omit<React.ComponentProps<typeof SdkDateInput>, "className" | "children">, FieldWrap {}

/** Labelled date field. Value is an ISO date ("2026-11-02"); null until complete. */
export function DateField({ label = "Tarih", description, error, className, locale = "tr-TR", defaultValue = "2026-12-04", ...props }: DateFieldProps) {
  return (
    <Field className={cn("flex flex-col gap-1.5", className)} invalid={!!error || undefined}>
      <FieldLabel className="text-sm font-medium text-fg">{label}</FieldLabel>
      <SdkDateInput locale={locale} defaultValue={defaultValue} className={box} {...props} />
      {description ? <FieldDescription className="text-xs text-fg-muted">{description}</FieldDescription> : null}
      {error ? <FieldError className="text-xs text-ink-red">{error}</FieldError> : null}
    </Field>
  );
}

export interface TimeFieldProps extends Omit<React.ComponentProps<typeof SdkTimeInput>, "className" | "children">, FieldWrap {}

/** Labelled time field. Value is 24-hour "14:30" whatever clock the locale shows. */
export function TimeField({ label = "Saat", description, error, className, locale = "tr-TR", defaultValue = "09:30", ...props }: TimeFieldProps) {
  return (
    <Field className={cn("flex flex-col gap-1.5", className)} invalid={!!error || undefined}>
      <FieldLabel className="text-sm font-medium text-fg">{label}</FieldLabel>
      <SdkTimeInput locale={locale} defaultValue={defaultValue} className={box} {...props} />
      {description ? <FieldDescription className="text-xs text-fg-muted">{description}</FieldDescription> : null}
      {error ? <FieldError className="text-xs text-ink-red">{error}</FieldError> : null}
    </Field>
  );
}
