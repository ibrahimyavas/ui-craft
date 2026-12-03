// ui-craft: number input with step buttons. Written for the kit after the number-field pattern in
// Origin UI / coss.com ui (MIT), without the react-aria dependency: kit field styling, keyboard
// stepping (Arrow keys, Shift ×10, PageUp/PageDown, Home/End), clamping, locale formatting.
import * as React from "react";
import { Minus, Plus } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { fieldBase } from "./input";

export interface NumberFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "type" | "min" | "max" | "step" | "size"> {
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Intl.NumberFormat options for display, e.g. { style: "currency", currency: "TRY" }. */
  formatOptions?: Intl.NumberFormatOptions;
  locale?: string;
  invalid?: boolean;
  /** Accessible names for the buttons. */
  decrementLabel?: string;
  incrementLabel?: string;
}

const clamp = (v: number, min?: number, max?: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, v));
const decimals = (n: number) => (String(n).split(".")[1] ?? "").length;

export const NumberField = React.forwardRef<HTMLInputElement, NumberFieldProps>(
  (
    {
      value: valueProp,
      defaultValue = 2,
      onValueChange,
      min = 0,
      max = 99,
      step = 1,
      formatOptions,
      locale = "tr-TR",
      invalid,
      disabled,
      decrementLabel = "Azalt",
      incrementLabel = "Artır",
      className,
      onBlur,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const [inner, setInner] = React.useState<number | null>(defaultValue);
    const value = valueProp !== undefined ? valueProp : inner;
    const fmt = React.useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: Math.max(decimals(step), 2), ...formatOptions }), [locale, formatOptions, step]);
    const [text, setText] = React.useState(value == null ? "" : fmt.format(value));
    const [editing, setEditing] = React.useState(false);

    React.useEffect(() => {
      if (!editing) setText(value == null ? "" : fmt.format(value));
    }, [value, fmt, editing]);

    const commit = (next: number | null) => {
      const v = next == null || Number.isNaN(next) ? null : Number(clamp(next, min, max).toFixed(Math.max(decimals(step), 6)));
      if (valueProp === undefined) setInner(v);
      onValueChange?.(v);
      setText(v == null ? "" : fmt.format(v));
    };

    // Accept both "1.234,5" (tr) and "1234.5": drop group separators, use "." as decimal.
    const parse = (s: string): number | null => {
      const parts = fmt.formatToParts(12345.6);
      const group = parts.find((p) => p.type === "group")?.value ?? ",";
      const dec = parts.find((p) => p.type === "decimal")?.value ?? ".";
      const clean = s.replace(/[^\d.,\-]/g, "").split(group).join("").replace(dec, ".");
      if (clean === "" || clean === "-") return null;
      const n = Number(clean);
      return Number.isNaN(n) ? null : n;
    };

    const nudge = (dir: 1 | -1, factor = 1) => commit((value ?? min ?? 0) + dir * step * factor);
    const atMin = value != null && min !== undefined && value <= min;
    const atMax = value != null && max !== undefined && value >= max;

    const btn =
      "flex h-full w-9 shrink-0 items-center justify-center text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5";

    return (
      <div
        className={cn(fieldBase, "flex h-9 items-stretch overflow-hidden p-0 focus-within:border-fg-muted focus-within:ring-4 focus-within:ring-ring", className)}
        data-disabled={disabled || undefined}
      >
        <button type="button" tabIndex={-1} aria-label={decrementLabel} className={cn(btn, "border-r border-line")} disabled={disabled || atMin} onClick={() => nudge(-1)}>
          <Minus weight="bold" />
        </button>
        <input
          ref={ref}
          type="text"
          inputMode="decimal"
          role="spinbutton"
          aria-valuenow={value ?? undefined}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-invalid={invalid || undefined}
          disabled={disabled}
          value={text}
          onFocus={() => setEditing(true)}
          onChange={(e) => setText(e.target.value)}
          onBlur={(e) => {
            setEditing(false);
            commit(parse(text));
            onBlur?.(e);
          }}
          onKeyDown={(e) => {
            const big = e.shiftKey ? 10 : 1;
            if (e.key === "ArrowUp") { e.preventDefault(); nudge(1, big); }
            else if (e.key === "ArrowDown") { e.preventDefault(); nudge(-1, big); }
            else if (e.key === "PageUp") { e.preventDefault(); nudge(1, 10); }
            else if (e.key === "PageDown") { e.preventDefault(); nudge(-1, 10); }
            else if (e.key === "Home" && min !== undefined) { e.preventDefault(); commit(min); }
            else if (e.key === "End" && max !== undefined) { e.preventDefault(); commit(max); }
            else if (e.key === "Enter") commit(parse(text));
            onKeyDown?.(e);
          }}
          className="w-full min-w-0 bg-transparent px-2 text-center text-sm tabular-nums text-fg outline-none placeholder:text-fg-subtle"
          {...props}
        />
        <button type="button" tabIndex={-1} aria-label={incrementLabel} className={cn(btn, "border-l border-line")} disabled={disabled || atMax} onClick={() => nudge(1)}>
          <Plus weight="bold" />
        </button>
      </div>
    );
  },
);
NumberField.displayName = "NumberField";
