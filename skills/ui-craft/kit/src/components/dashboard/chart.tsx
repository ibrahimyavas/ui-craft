import * as React from "react";
import { cn } from "@/lib/utils";

/*
 * Shared chart pieces (used with recharts).
 * Colors are CSS variables, so charts follow the light/dark theme with no re-render.
 * Series colors come from a validated, colorblind-safe order: assign them in order,
 * never cycle past 5. A single series uses ink.
 */

export const SERIES = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"] as const;
export const INK = "var(--chart-ink)";

export const seriesColor = (index: number) => SERIES[Math.min(index, SERIES.length - 1)];

/** Spread onto <XAxis>/<YAxis>: recessive ticks, no axis lines. */
export const axisProps = {
  tick: { fill: "var(--fg-muted)", fontSize: 11, fontFamily: "var(--font-code)" },
  tickLine: false,
  axisLine: false,
  tickMargin: 8,
} as const;

/** Spread onto <CartesianGrid>: horizontal hairlines only. */
export const gridProps = { stroke: "var(--line)", strokeDasharray: "0", vertical: false } as const;

export interface SeriesDef {
  key: string;
  label: string;
  /** Overrides the automatic color for this series. */
  color?: string;
}

/** Resolves series colors once, so legend and marks always match. */
export function withColors(series: SeriesDef[]) {
  return series.map((s, i) => ({ ...s, color: s.color ?? (series.length === 1 ? INK : seriesColor(i)) }));
}

export interface ChartCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Controls on the right of the header, e.g. a range picker. */
  actions?: React.ReactNode;
  /** Big headline figure under the title. */
  value?: React.ReactNode;
  footer?: React.ReactNode;
}

export function ChartCard({ title, description, actions, value, footer, className, children, ...props }: ChartCardProps) {
  return (
    <div className={cn("@container flex flex-col gap-5 rounded-xl border border-line bg-surface p-5 @md:p-6", className)} {...props}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-medium text-fg">{title}</h3>
          {description && <p className="text-[13px] text-fg-muted">{description}</p>}
          {value && <div className="mt-2 font-serif text-4xl leading-none tracking-[-0.03em] text-fg tabular-nums">{value}</div>}
        </div>
        {actions}
      </div>
      {children}
      {footer}
    </div>
  );
}

export interface LegendItem {
  label: string;
  color: string;
  value?: React.ReactNode;
}

/** Legend with swatches; include values so identity never relies on color alone. */
export function ChartLegend({ items, className, layout = "row" }: { items: LegendItem[]; className?: string; layout?: "row" | "column" }) {
  return (
    <ul className={cn(layout === "row" ? "flex flex-wrap gap-x-5 gap-y-2" : "flex flex-col gap-2.5", "text-[13px]", className)}>
      {items.map((i) => (
        <li key={i.label} className="flex items-center gap-2">
          <span aria-hidden className="size-2.5 shrink-0 rounded-[3px]" style={{ background: i.color }} />
          <span className="text-fg-body">{i.label}</span>
          {i.value !== undefined && <span className="ml-auto pl-3 font-mono text-xs tabular-nums text-fg">{i.value}</span>}
        </li>
      ))}
    </ul>
  );
}

type TipItem = { name?: string | number; value?: unknown; color?: string; stroke?: string; fill?: string; dataKey?: unknown };

export interface ChartTooltipContentProps {
  active?: boolean;
  payload?: ReadonlyArray<TipItem>;
  label?: unknown;
  formatValue?: (value: number) => React.ReactNode;
  formatLabel?: (label: unknown) => React.ReactNode;
  /** Adds a total row for stacked charts. */
  showTotal?: boolean;
}

/** Tooltip body for recharts: <Tooltip content={(p) => <ChartTooltipContent {...p} />} /> */
export function ChartTooltipContent({ active, payload, label, formatValue = (v) => v.toLocaleString(), formatLabel, showTotal }: ChartTooltipContentProps) {
  if (!active || !payload?.length) return null;
  const total = payload.reduce((s, p) => s + (typeof p.value === "number" ? p.value : 0), 0);
  return (
    <div className="min-w-40 rounded-lg border border-line bg-surface px-3 py-2.5 text-[13px] shadow-overlay">
      {label !== undefined && <div className="mb-1.5 font-mono text-[11px] text-fg-muted">{formatLabel ? formatLabel(label) : String(label)}</div>}
      <ul className="flex flex-col gap-1">
        {payload.map((p) => (
          <li key={String(p.dataKey ?? p.name)} className="flex items-center gap-2">
            <span aria-hidden className="size-2 rounded-[2px]" style={{ background: p.color ?? p.stroke ?? p.fill }} />
            <span className="text-fg-body">{p.name}</span>
            <span className="ml-auto pl-4 font-mono tabular-nums text-fg">{typeof p.value === "number" ? formatValue(p.value) : String(p.value)}</span>
          </li>
        ))}
      </ul>
      {showTotal && payload.length > 1 && (
        <div className="mt-1.5 flex justify-between border-t border-line pt-1.5">
          <span className="text-fg-muted">Total</span>
          <span className="font-mono tabular-nums text-fg">{formatValue(total)}</span>
        </div>
      )}
    </div>
  );
}

/** Visually hidden data table, so screen readers get the numbers behind a chart. */
export function ChartDataTable({
  caption,
  rows,
  columns,
}: {
  caption: string;
  rows: Record<string, unknown>[];
  columns: { key: string; label: string }[];
}) {
  return (
    <table className="sr-only">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c.key} scope="col">
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {columns.map((c) => (
              <td key={c.key}>{String(r[c.key])}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
