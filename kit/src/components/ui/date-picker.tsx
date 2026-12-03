import * as React from "react";
import { CalendarBlank } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { fieldBase } from "./input";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Calendar, addDays, startOfDay, type CalendarProps, type DateRange } from "./calendar";

type Shared = Pick<CalendarProps, "weekStartsOn" | "locale" | "min" | "max" | "isDateDisabled"> & {
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  id?: string;
};

const fmt = (locale?: string) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" });

function Trigger({
  id,
  disabled,
  invalid,
  className,
  empty,
  children,
}: {
  id?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  empty: boolean;
  children: React.ReactNode;
}) {
  return (
    <PopoverTrigger asChild>
      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-invalid={invalid || undefined}
        className={cn(
          fieldBase,
          "flex h-9 items-center gap-2 px-3 text-left",
          empty && "text-fg-subtle",
          className,
        )}
      >
        <CalendarBlank weight="bold" className="size-4 shrink-0 text-fg-muted" />
        <span className="truncate">{children}</span>
      </button>
    </PopoverTrigger>
  );
}

/* ---------- single date ---------- */

export interface DatePickerProps extends Shared {
  value?: Date | null;
  onChange?: (date: Date) => void;
}

export function DatePicker({ value, onChange, placeholder = "Pick a date", locale, className, id, disabled, invalid, ...calendar }: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Trigger id={id} disabled={disabled} invalid={invalid} className={className} empty={!value}>
        {value ? fmt(locale).format(value) : placeholder}
      </Trigger>
      <PopoverContent align="start" className="w-auto p-3">
        <Calendar
          {...calendar}
          locale={locale}
          value={value}
          onChange={(d) => {
            onChange?.(d);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

/* ---------- date range ---------- */

export interface DateRangePreset {
  label: string;
  range: () => DateRange;
}

export const defaultRangePresets: DateRangePreset[] = [
  { label: "Today", range: () => ({ from: startOfDay(new Date()), to: startOfDay(new Date()) }) },
  { label: "Last 7 days", range: () => ({ from: addDays(startOfDay(new Date()), -6), to: startOfDay(new Date()) }) },
  { label: "Last 30 days", range: () => ({ from: addDays(startOfDay(new Date()), -29), to: startOfDay(new Date()) }) },
  {
    label: "This month",
    range: () => {
      const t = new Date();
      return { from: new Date(t.getFullYear(), t.getMonth(), 1), to: new Date(t.getFullYear(), t.getMonth() + 1, 0) };
    },
  },
];

export interface DateRangePickerProps extends Shared {
  value?: DateRange;
  onChange?: (range: DateRange) => void;
  /** Quick picks shown beside the calendar. Pass [] to hide. */
  presets?: DateRangePreset[];
}

export function DateRangePicker({
  value,
  onChange,
  placeholder = "Pick a date range",
  presets = defaultRangePresets,
  locale,
  className,
  id,
  disabled,
  invalid,
  ...calendar
}: DateRangePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<DateRange>(value ?? { from: null, to: null });
  React.useEffect(() => {
    if (open) setDraft(value ?? { from: null, to: null });
  }, [open, value]);

  const f = fmt(locale);
  const label =
    value?.from && value.to
      ? `${f.format(value.from)} – ${f.format(value.to)}`
      : value?.from
        ? f.format(value.from)
        : placeholder;

  function commit(r: DateRange) {
    setDraft(r);
    if (r.from && r.to) {
      onChange?.(r);
      setOpen(false);
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Trigger id={id} disabled={disabled} invalid={invalid} className={className} empty={!value?.from}>
        {label}
      </Trigger>
      <PopoverContent align="start" className="flex w-auto flex-col gap-3 p-3 sm:flex-row">
        {presets.length > 0 && (
          <div className="flex flex-row flex-wrap gap-1 border-line sm:w-36 sm:flex-col sm:border-r sm:pr-3">
            {presets.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => commit(p.range())}
                className="h-8 rounded-md px-2 text-left text-[13px] text-fg-body transition-colors hover:bg-surface-hover hover:text-fg"
              >
                {p.label}
              </button>
            ))}
          </div>
        )}
        <Calendar {...calendar} mode="range" locale={locale} value={draft} onChange={commit} />
      </PopoverContent>
    </Popover>
  );
}
