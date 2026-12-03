import * as React from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

/* ---------- date helpers (no dependencies) ---------- */

export interface DateRange {
  from: Date | null;
  to: Date | null;
}

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const addMonths = (d: Date, n: number) => {
  const r = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate();
  r.setDate(Math.min(d.getDate(), last));
  return r;
};
export const isSameDay = (a?: Date | null, b?: Date | null) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const isSameMonth = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
const isBefore = (a: Date, b: Date) => startOfDay(a).getTime() < startOfDay(b).getTime();

/* ---------- component ---------- */

type SingleProps = {
  mode?: "single";
  value?: Date | null;
  onChange?: (date: Date) => void;
};

type RangeProps = {
  mode: "range";
  value?: DateRange;
  onChange?: (range: DateRange) => void;
};

export type CalendarProps = (SingleProps | RangeProps) & {
  /** Month shown first. Defaults to the selected date or today. */
  defaultMonth?: Date;
  /** 0 = Sunday, 1 = Monday. */
  weekStartsOn?: 0 | 1;
  /** BCP 47 locale for month and weekday names, e.g. "tr-TR". */
  locale?: string;
  min?: Date;
  max?: Date;
  isDateDisabled?: (date: Date) => boolean;
  className?: string;
};

export function Calendar(props: CalendarProps) {
  const { weekStartsOn = 1, locale, min, max, isDateDisabled, className } = props;
  const today = startOfDay(new Date());

  const selectedAnchor =
    props.mode === "range" ? props.value?.from ?? null : (props.value as Date | null | undefined) ?? null;

  const [month, setMonth] = React.useState(() => startOfDay(props.defaultMonth ?? selectedAnchor ?? today));
  const [focused, setFocused] = React.useState<Date>(() => startOfDay(selectedAnchor ?? today));
  const [hovered, setHovered] = React.useState<Date | null>(null);
  const keyboardNav = React.useRef(false);
  const gridRef = React.useRef<HTMLDivElement>(null);

  const monthLabel = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(month);
  const dayLabel = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const weekdayFmt = new Intl.DateTimeFormat(locale, { weekday: "short" });

  // 6 rows x 7 days, starting on the configured weekday.
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const offset = (first.getDay() - weekStartsOn + 7) % 7;
  const gridStart = addDays(first, -offset);
  const days = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));
  const weekdays = days.slice(0, 7).map((d) => weekdayFmt.format(d).replace(".", ""));

  const disabled = (d: Date) =>
    (min && isBefore(d, min)) || (max && isBefore(max, d)) || (isDateDisabled?.(d) ?? false);

  React.useEffect(() => {
    if (!keyboardNav.current) return;
    keyboardNav.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
  }, [focused]);

  function moveFocus(next: Date) {
    keyboardNav.current = true;
    setFocused(next);
    if (!isSameMonth(next, month)) setMonth(new Date(next.getFullYear(), next.getMonth(), 1));
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const map: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focused, -1),
      ArrowRight: () => addDays(focused, 1),
      ArrowUp: () => addDays(focused, -7),
      ArrowDown: () => addDays(focused, 7),
      PageUp: () => addMonths(focused, -1),
      PageDown: () => addMonths(focused, 1),
      Home: () => addDays(focused, -((focused.getDay() - weekStartsOn + 7) % 7)),
      End: () => addDays(focused, 6 - ((focused.getDay() - weekStartsOn + 7) % 7)),
    };
    const fn = map[e.key];
    if (!fn) return;
    e.preventDefault();
    moveFocus(fn());
  }

  function select(d: Date) {
    setFocused(d);
    if (props.mode === "range") {
      const { from, to } = props.value ?? { from: null, to: null };
      if (!from || to) props.onChange?.({ from: d, to: null });
      else if (isBefore(d, from)) props.onChange?.({ from: d, to: from });
      else props.onChange?.({ from, to: d });
    } else {
      (props.onChange as SingleProps["onChange"])?.(d);
    }
  }

  function rangeState(d: Date) {
    if (props.mode !== "range") return null;
    const from = props.value?.from ?? null;
    const to = props.value?.to ?? (from && hovered && !isBefore(hovered, from) ? hovered : null);
    if (!from) return null;
    const isStart = isSameDay(d, from);
    const isEnd = isSameDay(d, to);
    const inside = !!to && !isBefore(d, from) && !isBefore(to, d);
    return { isStart, isEnd, inside, preview: !props.value?.to };
  }

  return (
    <div className={cn("w-fit select-none", className)}>
      <div className="mb-3 flex items-center justify-between gap-2 pl-1">
        <span className="font-serif text-xl capitalize tracking-[-0.01em] text-fg" aria-live="polite">
          {monthLabel}
        </span>
        <div className="flex items-center gap-0.5">
          <NavButton label="Previous month" onClick={() => setMonth((m) => addMonths(m, -1))}>
            <CaretLeft weight="bold" />
          </NavButton>
          <NavButton label="Next month" onClick={() => setMonth((m) => addMonths(m, 1))}>
            <CaretRight weight="bold" />
          </NavButton>
        </div>
      </div>

      <div role="grid" ref={gridRef} onKeyDown={onKeyDown} onMouseLeave={() => setHovered(null)}>
        <div role="row" className="grid grid-cols-7">
          {weekdays.map((w, i) => (
            <span
              role="columnheader"
              key={i}
              className="grid h-8 place-items-center text-[11px] font-medium uppercase tracking-[0.05em] text-fg-subtle"
            >
              {w}
            </span>
          ))}
        </div>
        {Array.from({ length: 6 }, (_, row) => (
          <div role="row" key={row} className="grid grid-cols-7">
            {days.slice(row * 7, row * 7 + 7).map((d) => {
              const outside = !isSameMonth(d, month);
              const isDisabled = disabled(d);
              const r = rangeState(d);
              const selected =
                props.mode === "range" ? !!r && (r.isStart || r.isEnd) : isSameDay(d, props.value as Date | null);
              const between = !!r && r.inside && !r.isStart && !r.isEnd;

              return (
                <div
                  role="gridcell"
                  key={d.toISOString()}
                  aria-selected={selected || between || undefined}
                  className={cn(
                    "p-px",
                    between && "bg-surface-hover",
                    r?.isStart && r.inside && !r.isEnd && "rounded-l-md bg-surface-hover",
                    r?.isEnd && r.inside && !r.isStart && "rounded-r-md bg-surface-hover",
                  )}
                >
                  <button
                    type="button"
                    tabIndex={isSameDay(d, focused) ? 0 : -1}
                    disabled={isDisabled}
                    aria-label={dayLabel.format(d)}
                    aria-current={isSameDay(d, today) ? "date" : undefined}
                    onClick={() => select(d)}
                    onMouseEnter={() => setHovered(d)}
                    onFocus={() => setFocused(d)}
                    className={cn(
                      "relative grid size-9 place-items-center rounded-md text-sm tabular-nums text-fg-body transition-colors",
                      "hover:bg-surface-hover focus-visible:outline-offset-0",
                      outside && "text-fg-subtle",
                      isSameDay(d, today) && !selected && "font-semibold text-fg",
                      selected && "bg-primary text-primary-fg hover:bg-primary-hover",
                      selected && r?.preview && r.isEnd && !r.isStart && "bg-primary/70",
                      isDisabled && "pointer-events-none text-fg-subtle line-through decoration-fg-subtle/60",
                    )}
                  >
                    {d.getDate()}
                    {isSameDay(d, today) && !selected && (
                      <span aria-hidden className="absolute bottom-1.5 size-1 rounded-full bg-current" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function NavButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-7 place-items-center rounded-md text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg [&_svg]:size-3.5"
    >
      {children}
    </button>
  );
}
