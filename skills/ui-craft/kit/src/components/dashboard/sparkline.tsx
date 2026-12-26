import { cn } from "@/lib/utils";

export interface SparklineProps {
  values: number[];
  height?: number;
  /** Line color. Defaults to ink. */
  color?: string;
  /** Light fill under the line. */
  area?: boolean;
  /** Read by screen readers, e.g. "Revenue, last 12 weeks, rising". */
  label?: string;
  className?: string;
}

/** Tiny trend line with no axes. Stretches to its container's width. */
export function Sparkline({ values, height = 36, color = "var(--chart-ink)", area = true, label, className }: SparklineProps) {
  if (values.length < 2) return null;
  const w = 100;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pad = 3;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * w, pad + (1 - (v - min) / span) * (height - pad * 2)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
  const [lx, ly] = pts[pts.length - 1];

  return (
    <div
      role="img"
      aria-label={label ?? `Trend from ${values[0]} to ${values[values.length - 1]}`}
      className={cn("relative w-full", className)}
      style={{ height }}
    >
      {/* Stretched horizontally, so strokes use non-scaling-stroke and the end dot is HTML. */}
      <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full overflow-visible">
        {area && <path d={`${line} L${w},${height} L0,${height} Z`} fill={color} fillOpacity={0.07} />}
        <path d={line} fill="none" stroke={color} strokeWidth={1.5} vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <span
        aria-hidden
        className="absolute size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-surface"
        style={{ left: `${lx}%`, top: ly, background: color }}
      />
    </div>
  );
}
