import * as React from "react";
import { cn } from "@/lib/utils";
import "./expressive.css";

export interface AuroraBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Three blob colors. */
  colors?: [string, string, string];
  /** Base color under the blobs. */
  base?: string;
  /** Blur radius in pixels. */
  blur?: number;
  /** Seconds per drift cycle. Lower is faster. */
  duration?: number;
  /** Fine film grain over the top. */
  grain?: boolean;
}

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Slow, heavily blurred color blobs. Pure CSS: transforms only, paused by reduced motion. */
export function AuroraBackground({
  colors = ["#6d5dfc", "#ff7eb6", "#22d3ee"],
  base = "#0b0b14",
  blur = 80,
  duration = 22,
  grain = true,
  className,
  children,
  ...props
}: AuroraBackgroundProps) {
  const blob = "absolute size-[60%] rounded-full opacity-70 will-change-transform";
  return (
    <div className={cn("relative isolate overflow-hidden", className)} style={{ background: base }} {...props}>
      <div aria-hidden className="pointer-events-none absolute inset-[-20%]" style={{ filter: `blur(${blur}px)` }}>
        <span className={cn(blob, "left-[5%] top-[10%]")} style={{ background: colors[0], animation: `xp-drift-a ${duration}s ease-in-out infinite` }} />
        <span className={cn(blob, "right-[0%] top-[25%]")} style={{ background: colors[1], animation: `xp-drift-b ${duration * 1.3}s ease-in-out infinite` }} />
        <span className={cn(blob, "bottom-[0%] left-[25%]")} style={{ background: colors[2], animation: `xp-drift-c ${duration * 0.9}s ease-in-out infinite` }} />
      </div>
      {grain && <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />}
      {children && <div className="relative z-10 size-full">{children}</div>}
    </div>
  );
}
