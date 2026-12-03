import * as React from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChartCard, ChartLegend, ChartTooltipContent, seriesColor } from "./chart";

export interface DonutSlice {
  label: string;
  value: number;
}

export interface DonutCardProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  /**
   * Parts of a whole. Five slices at most: anything past the fourth
   * folds into "Other" so colors stay distinguishable.
   */
  data: DonutSlice[];
  /** Label in the middle, under the total. */
  centerLabel?: string;
  formatValue?: (v: number) => string;
  actions?: React.ReactNode;
  className?: string;
}

function fold(data: DonutSlice[]) {
  const sorted = [...data].sort((a, b) => b.value - a.value);
  if (sorted.length <= 5) return sorted;
  const head = sorted.slice(0, 4);
  const other = sorted.slice(4).reduce((s, d) => s + d.value, 0);
  return [...head, { label: "Other", value: other }];
}

/** Share of a total, with the legend carrying values and percentages. */
export function DonutCard({ title, description, data, centerLabel = "Total", formatValue = (v) => v.toLocaleString(), actions, className }: DonutCardProps) {
  const slices = fold(data);
  const total = slices.reduce((s, d) => s + d.value, 0);
  const color = (d: DonutSlice, i: number) => (d.label === "Other" ? "var(--line-strong)" : seriesColor(i));

  return (
    <ChartCard title={title} description={description} actions={actions} className={className}>
      <div className="grid items-center gap-6 @sm:grid-cols-[minmax(0,11rem)_1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-44">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip content={(p) => <ChartTooltipContent {...p} formatValue={formatValue} />} />
              <Pie
                data={slices}
                dataKey="value"
                nameKey="label"
                innerRadius="68%"
                outerRadius="100%"
                stroke="var(--surface)"
                strokeWidth={2}
                cornerRadius={3}
                startAngle={90}
                endAngle={-270}
                isAnimationActive={false}
              >
                {slices.map((d, i) => (
                  <Cell key={d.label} fill={color(d, i)} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-serif text-3xl leading-none tracking-[-0.03em] text-fg tabular-nums">{formatValue(total)}</span>
            <span className="mt-1 text-[11px] text-fg-muted">{centerLabel}</span>
          </div>
        </div>
        <ChartLegend
          layout="column"
          items={slices.map((d, i) => ({
            label: d.label,
            color: color(d, i),
            value: (
              <>
                {formatValue(d.value)} <span className="text-fg-subtle">· {total ? Math.round((d.value / total) * 100) : 0}%</span>
              </>
            ),
          }))}
        />
      </div>
    </ChartCard>
  );
}
