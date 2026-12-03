import * as React from "react";
import { cn } from "@/lib/utils";

type Tone = "default" | "blue" | "green" | "yellow" | "red" | "violet" | "gradient";

const fill: Record<Tone, string> = {
  default: "bg-primary",
  blue: "bg-ink-blue",
  green: "bg-ink-green",
  yellow: "bg-ink-yellow",
  red: "bg-ink-red",
  violet: "bg-ink-violet",
  gradient: "bg-[linear-gradient(90deg,var(--chart-1),var(--chart-5),var(--chart-2))]",
};

const stroke: Record<Tone, string> = {
  default: "stroke-primary",
  blue: "stroke-ink-blue",
  green: "stroke-ink-green",
  yellow: "stroke-ink-yellow",
  red: "stroke-ink-red",
  violet: "stroke-ink-violet",
  gradient: "stroke-chart-1",
};

export interface ProgressProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  value?: number;
  max?: number;
  tone?: Tone;
  size?: "xs" | "sm" | "md" | "lg";
  /** Unknown duration: shows a sliding bar instead of a fill. */
  indeterminate?: boolean;
  label?: React.ReactNode;
  /** Shows the percentage (or your formatted string) next to the label. */
  showValue?: boolean | ((value: number, max: number) => React.ReactNode);
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ value = 0, max = 100, tone = "default", size = "sm", indeterminate, label, showValue, className, ...props }, ref) => {
    const clamped = Math.min(Math.max(value, 0), max);
    const ratio = max > 0 ? clamped / max : 0;
    const valueText =
      typeof showValue === "function" ? showValue(clamped, max) : `${Math.round(ratio * 100)}%`;

    return (
      <div ref={ref} className={cn("flex w-full flex-col gap-2", className)} {...props}>
        {(label || showValue) && (
          <div className="flex items-baseline justify-between gap-3 text-[13px]">
            {label && <span className="text-fg-body">{label}</span>}
            {showValue && !indeterminate && (
              <span className="ml-auto font-mono text-xs tabular-nums text-fg-muted">{valueText}</span>
            )}
          </div>
        )}
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={indeterminate ? undefined : clamped}
          aria-label={typeof label === "string" ? label : undefined}
          className={cn("relative w-full overflow-hidden rounded-full bg-canvas-subtle ring-1 ring-inset ring-line", { xs: "h-1", sm: "h-1.5", md: "h-2.5", lg: "h-3.5" }[size])}
        >
          {indeterminate ? (
            <div className={cn("absolute inset-0 animate-indeterminate rounded-full", fill[tone])} />
          ) : (
            <div
              className={cn("h-full origin-left rounded-full transition-transform duration-500 ease-out-expo", fill[tone])}
              style={{ transform: `scaleX(${ratio})` }}
            />
          )}
        </div>
      </div>
    );
  },
);
Progress.displayName = "Progress";

export interface CircularProgressProps extends React.SVGAttributes<SVGSVGElement> {
  value?: number;
  max?: number;
  size?: number;
  thickness?: number;
  tone?: Tone;
  /** Content centered inside the ring, e.g. the percentage. */
  children?: React.ReactNode;
}

export function CircularProgress({
  value = 0,
  max = 100,
  size = 44,
  thickness = 4,
  tone = "default",
  children,
  className,
  ...props
}: CircularProgressProps) {
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const ratio = max > 0 ? Math.min(Math.max(value, 0), max) / max : 0;
  return (
    <span
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn("relative inline-grid shrink-0 place-items-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" {...props}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={thickness} className="stroke-line" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={thickness}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - ratio)}
          className={cn("transition-[stroke-dashoffset] duration-500 ease-out-expo", stroke[tone])}
        />
      </svg>
      {children && (
        <span className="absolute inset-0 grid place-items-center font-mono text-[11px] tabular-nums text-fg">
          {children}
        </span>
      )}
    </span>
  );
}
