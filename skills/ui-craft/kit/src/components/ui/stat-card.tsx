import * as React from "react";
import { ArrowDownRight, ArrowUpRight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Percentage change, e.g. 12.4 or -3. Sign decides color and arrow. */
  delta?: number;
  /** Context for the delta, e.g. "vs last month". */
  deltaLabel?: React.ReactNode;
  /** Set when a drop is good news (e.g. churn, response time). */
  invertDelta?: boolean;
  icon?: React.ReactNode;
  /** Optional slot under the value, e.g. a sparkline. */
  footer?: React.ReactNode;
}

export const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  ({ label, value, delta, deltaLabel, invertDelta, icon, footer, className, ...props }, ref) => {
    const up = (delta ?? 0) >= 0;
    const good = invertDelta ? !up : up;
    return (
      <div
        ref={ref}
        className={cn("flex flex-col gap-4 rounded-xl border border-line bg-surface p-6", className)}
        {...props}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-[13px] text-fg-muted">{label}</span>
          {icon && (
            <span className="grid size-7 place-items-center rounded-md bg-canvas-subtle text-fg-muted [&_svg]:size-4">
              {icon}
            </span>
          )}
        </div>
        <div className="font-serif text-4xl leading-none tracking-[-0.03em] text-fg tabular-nums">{value}</div>
        {delta !== undefined && (
          <div className="flex items-center gap-2 text-[13px]">
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-medium tabular-nums",
                good ? "bg-tint-green text-ink-green" : "bg-tint-red text-ink-red",
              )}
            >
              {up ? <ArrowUpRight weight="bold" className="size-3" /> : <ArrowDownRight weight="bold" className="size-3" />}
              {Math.abs(delta).toLocaleString(undefined, { maximumFractionDigits: 1 })}%
            </span>
            {deltaLabel && <span className="text-fg-muted">{deltaLabel}</span>}
          </div>
        )}
        {footer}
      </div>
    );
  },
);
StatCard.displayName = "StatCard";
