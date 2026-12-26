// Ported from Tremor CategoryBar v0.0.3 (Apache-2.0, https://github.com/tremorlabs/tremor) onto kit tokens.
// Changes: series colours from --chart-1..5; kit Tooltip; tabular labels in the muted text role;
// marker moves with transform only; accessible meter semantics.
import * as React from "react";
import { cn } from "@/lib/utils";
import { Tooltip } from "@/components/ui/tooltip";

const SERIES = ["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5"] as const;

export interface CategoryBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Segment sizes, in order. Their sum is the scale's maximum. */
  values?: number[];
  /** Optional names for the segments (used in the accessible label). */
  labels?: string[];
  /** Marks a position on the bar, e.g. the current score. */
  marker?: { value: number; tooltip?: string };
  /** Show cumulative numbers above the bar. */
  showLabels?: boolean;
  /** Accessible name. */
  label?: string;
}

const sum = (arr: number[]) => arr.reduce((a, b) => a + b, 0);
const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

function BarLabels({ values }: { values: number[] }) {
  const total = sum(values);
  let running = 0;
  let hidden = 0;
  return (
    <div className="relative mb-2 flex h-5 w-full text-xs tabular-nums text-fg-muted">
      <span className="absolute bottom-0 left-0">0</span>
      {values.map((v, i) => {
        running += v;
        const show =
          (v >= 0.1 * total || hidden >= 0.09 * total) && total - running >= 0.1 * total && running >= 0.1 * total && running < 0.9 * total;
        hidden = show ? 0 : hidden + v;
        return (
          <div key={i} className="flex items-end justify-end" style={{ width: `${total ? (v / total) * 100 : 0}%` }}>
            {show ? <span className="translate-x-1/2">{fmt(running)}</span> : null}
          </div>
        );
      })}
      <span className="absolute bottom-0 right-0">{fmt(total)}</span>
    </div>
  );
}

export const CategoryBar = React.forwardRef<HTMLDivElement, CategoryBarProps>(
  ({ values = [40, 30, 20, 10], labels, marker = { value: 62, tooltip: "Puan: 62" }, showLabels = true, label = "Dağılım", className, ...props }, ref) => {
    const total = sum(values);
    const markerValue = marker ? Math.min(Math.max(marker.value, 0), total) : undefined;
    const left = markerValue !== undefined && total ? (markerValue / total) * 100 : 0;

    let segmentIndex = values.length - 1;
    if (markerValue !== undefined) {
      let acc = 0;
      for (let i = 0; i < values.length; i++) {
        acc += values[i];
        if (acc >= markerValue && values[i] > 0) { segmentIndex = i; break; }
      }
    }

    const description = labels?.length ? values.map((v, i) => `${labels[i] ?? i + 1}: ${fmt(v)}`).join(", ") : undefined;

    const markerEl = (
      <span
        aria-hidden
        className={cn("block h-4 w-1 rounded-full ring-2 ring-canvas", SERIES[segmentIndex % SERIES.length])}
      />
    );

    return (
      <div
        ref={ref}
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={markerValue}
        aria-valuetext={description}
        className={cn("w-full", className)}
        {...props}
      >
        {showLabels ? <BarLabels values={values} /> : null}
        <div className="relative flex h-2 w-full items-center">
          <div className="flex h-full flex-1 items-center gap-0.5 overflow-hidden rounded-full">
            {values.map((v, i) =>
              v > 0 ? <div key={i} className={cn("h-full", SERIES[i % SERIES.length])} style={{ width: `${(v / total) * 100}%` }} /> : null,
            )}
          </div>
          {markerValue !== undefined ? (
            <div className="absolute top-1/2 w-2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%` }}>
              {marker?.tooltip ? (
                <Tooltip content={marker.tooltip}>
                  <span tabIndex={0} aria-label={marker.tooltip} className="block rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    {markerEl}
                  </span>
                </Tooltip>
              ) : (
                markerEl
              )}
            </div>
          ) : null}
        </div>
      </div>
    );
  },
);
CategoryBar.displayName = "CategoryBar";
