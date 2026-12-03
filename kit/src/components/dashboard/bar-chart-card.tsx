import * as React from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartCard, ChartDataTable, ChartLegend, ChartTooltipContent, axisProps, gridProps, withColors, type SeriesDef } from "./chart";

export interface BarChartCardProps<T extends Record<string, unknown>> {
  title: React.ReactNode;
  description?: React.ReactNode;
  value?: React.ReactNode;
  data: T[];
  xKey: keyof T & string;
  series: SeriesDef[];
  /** Stack series instead of grouping them side by side. */
  stacked?: boolean;
  height?: number;
  formatValue?: (v: number) => string;
  formatX?: (v: unknown) => string;
  actions?: React.ReactNode;
  className?: string;
}

/** Magnitude by category. Rounded data-ends, 2px surface gaps between stacked segments. */
export function BarChartCard<T extends Record<string, unknown>>({
  title,
  description,
  value,
  data,
  xKey,
  series,
  stacked,
  height = 240,
  formatValue = (v) => v.toLocaleString(),
  formatX = (v) => String(v),
  actions,
  className,
}: BarChartCardProps<T>) {
  const colored = withColors(series);
  const totals = colored.map((s) => data.reduce((sum, d) => sum + Number(d[s.key] ?? 0), 0));

  return (
    <ChartCard title={title} description={description} value={value} actions={actions} className={className}>
      {colored.length > 1 && (
        <ChartLegend items={colored.map((s, i) => ({ label: s.label, color: s.color, value: formatValue(totals[i]) }))} />
      )}
      <div style={{ height }} className="-mx-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 6, right: 6, bottom: 0, left: 0 }} barCategoryGap="28%" barGap={2}>
            <CartesianGrid {...gridProps} />
            <XAxis dataKey={xKey as string} {...axisProps} tickFormatter={formatX} />
            <YAxis {...axisProps} width={44} tickFormatter={(v: number) => formatValue(v)} />
            <Tooltip
              cursor={{ fill: "var(--surface-hover)" }}
              content={(p) => <ChartTooltipContent {...p} formatValue={formatValue} formatLabel={formatX} showTotal={stacked} />}
            />
            {colored.map((s, i) => {
              const top = !stacked || i === colored.length - 1;
              return (
                <Bar
                  key={s.key}
                  dataKey={s.key}
                  name={s.label}
                  stackId={stacked ? "a" : undefined}
                  fill={s.color}
                  stroke="var(--surface)"
                  strokeWidth={stacked ? 2 : 0}
                  radius={top ? [4, 4, 0, 0] : 0}
                  maxBarSize={36}
                  isAnimationActive={false}
                />
              );
            })}
          </BarChart>
        </ResponsiveContainer>
      </div>
      <ChartDataTable
        caption={typeof title === "string" ? title : "Chart data"}
        rows={data}
        columns={[{ key: xKey, label: xKey }, ...colored.map((s) => ({ key: s.key, label: s.label }))]}
      />
    </ChartCard>
  );
}
