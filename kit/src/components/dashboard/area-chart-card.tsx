import * as React from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartCard, ChartDataTable, ChartLegend, ChartTooltipContent, axisProps, gridProps, withColors, type SeriesDef } from "./chart";

export interface AreaChartCardProps<T extends Record<string, unknown>> {
  title: React.ReactNode;
  description?: React.ReactNode;
  value?: React.ReactNode;
  data: T[];
  xKey: keyof T & string;
  /** One series draws in ink; two or more use the categorical order with a legend. */
  series: SeriesDef[];
  stacked?: boolean;
  height?: number;
  formatValue?: (v: number) => string;
  formatX?: (v: unknown) => string;
  /** Controls placed in the header, e.g. a range SegmentedControl. */
  actions?: React.ReactNode;
  className?: string;
}

/** Change over time. Crosshair tooltip on hover, hidden data table for screen readers. */
export function AreaChartCard<T extends Record<string, unknown>>({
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
}: AreaChartCardProps<T>) {
  const colored = withColors(series);
  const latest = data[data.length - 1];
  const multi = colored.length > 1;

  return (
    <ChartCard title={title} description={description} value={value} actions={actions} className={className}>
      {multi && (
        <ChartLegend
          items={colored.map((s) => ({ label: s.label, color: s.color, value: latest ? formatValue(Number(latest[s.key])) : undefined }))}
        />
      )}
      <div style={{ height }} className="-mx-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 6, right: 6, bottom: 0, left: 0 }}>
            <CartesianGrid {...gridProps} />
            <XAxis dataKey={xKey as string} {...axisProps} tickFormatter={formatX} minTickGap={24} />
            <YAxis {...axisProps} width={52} tickFormatter={(v: number) => formatValue(v)} />
            <Tooltip
              cursor={{ stroke: "var(--line-strong)", strokeWidth: 1 }}
              content={(p) => <ChartTooltipContent {...p} formatValue={formatValue} formatLabel={formatX} showTotal={stacked} />}
            />
            {colored.map((s) => (
              <Area
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.label}
                stackId={stacked ? "a" : undefined}
                stroke={s.color}
                strokeWidth={2}
                fill={s.color}
                fillOpacity={multi ? 0.06 : 0.07}
                activeDot={{ r: 4, strokeWidth: 2, stroke: "var(--surface)", fill: s.color }}
                isAnimationActive={false}
              />
            ))}
          </AreaChart>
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
