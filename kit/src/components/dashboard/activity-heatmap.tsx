import * as React from "react";
import { cn } from "@/lib/utils";

export interface HeatmapDay {
  /** ISO date, yyyy-mm-dd. */
  date: string;
  count: number;
}

export interface ActivityHeatmapProps {
  days: HeatmapDay[];
  /** Noun for the tooltip, e.g. "deploys". */
  unit?: string;
  locale?: string;
  className?: string;
}

/* Sequential encoding: one hue, stepped by opacity over the surface, so the
   lightest step recedes toward "nothing" in both themes. */
const STEPS = [0, 0.22, 0.45, 0.7, 1];

function level(count: number, max: number) {
  if (count <= 0 || max <= 0) return 0;
  return Math.min(4, Math.ceil((count / max) * 4));
}

/** Calendar heatmap: one column per week, Monday at the top. */
export function ActivityHeatmap({ days, unit = "events", locale, className }: ActivityHeatmapProps) {
  const [hover, setHover] = React.useState<HeatmapDay | null>(null);
  const max = Math.max(0, ...days.map((d) => d.count));
  const total = days.reduce((s, d) => s + d.count, 0);

  // Pad the start so the first column begins on a Monday.
  const first = days.length ? new Date(days[0].date) : new Date();
  const lead = (first.getDay() + 6) % 7;
  const cells: (HeatmapDay | null)[] = [...Array(lead).fill(null), ...days];
  const weeks: (HeatmapDay | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  const monthFmt = new Intl.DateTimeFormat(locale, { month: "short" });
  const dayFmt = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" });

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="overflow-x-auto pb-1 [scrollbar-width:thin]">
        <div className="inline-flex flex-col gap-1.5">
          <div className="flex gap-[3px] pl-0 font-mono text-[10px] text-fg-subtle" aria-hidden>
            {weeks.map((w, i) => {
              const firstDay = w.find(Boolean);
              const d = firstDay ? new Date(firstDay.date) : null;
              const show = d && d.getDate() <= 7;
              return (
                <span key={i} className="w-[11px] overflow-visible whitespace-nowrap">
                  {show ? monthFmt.format(d) : ""}
                </span>
              );
            })}
          </div>
          <div role="grid" aria-label={`${total.toLocaleString()} ${unit} in the last year`} className="flex gap-[3px]">
            {weeks.map((w, i) => (
              <div role="row" key={i} className="flex flex-col gap-[3px]">
                {Array.from({ length: 7 }, (_, j) => {
                  const d = w[j];
                  if (!d) return <span key={j} className="size-[11px]" />;
                  const l = level(d.count, max);
                  return (
                    <span
                      role="gridcell"
                      key={j}
                      aria-label={`${dayFmt.format(new Date(d.date))}: ${d.count} ${unit}`}
                      onMouseEnter={() => setHover(d)}
                      onMouseLeave={() => setHover(null)}
                      className="relative size-[11px] rounded-[2px] bg-canvas-subtle ring-1 ring-inset ring-line/70"
                    >
                      {l > 0 && <span className="absolute inset-0 rounded-[2px] bg-chart-1" style={{ opacity: STEPS[l] }} />}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-fg-muted">
        <span aria-live="polite" className="font-mono">
          {hover ? `${dayFmt.format(new Date(hover.date))} · ${hover.count} ${unit}` : `${total.toLocaleString()} ${unit} in the last year`}
        </span>
        <span className="flex items-center gap-1.5">
          Less
          {STEPS.map((o, i) => (
            <span key={i} className="relative size-[11px] rounded-[2px] bg-canvas-subtle ring-1 ring-inset ring-line/70">
              {o > 0 && <span className="absolute inset-0 rounded-[2px] bg-chart-1" style={{ opacity: o }} />}
            </span>
          ))}
          More
        </span>
      </div>
    </div>
  );
}
