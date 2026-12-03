import * as React from "react";
import { cn } from "@/lib/utils";

export const MESH_PRESETS = {
  /** Soft pastels on paper, with a fine grid. */
  pastel: { base: "#fbf8f4", stops: ["#ffd6e0", "#cde7ff", "#fff1c1", "#d9f5e5"] },
  /** Warm evening tones. */
  sunset: { base: "#fff4ec", stops: ["#ffb199", "#ff8fab", "#ffd6a5", "#c9b6ff"] },
  /** Deep and moody. */
  midnight: { base: "#0d0f1a", stops: ["#3b2a80", "#123c69", "#5b1e4f", "#0f4c4c"] },
} as const;

export interface MeshGradientProps extends React.HTMLAttributes<HTMLDivElement> {
  preset?: keyof typeof MESH_PRESETS;
  /** Four colors placed in the corners; overrides the preset's stops. */
  stops?: [string, string, string, string];
  base?: string;
  /** Grid cell size in pixels, or 0 for none. */
  grid?: number;
}

/** A static four-corner mesh gradient with an optional hairline grid. No animation, no canvas. */
export function MeshGradient({ preset = "pastel", stops, base, grid = 40, className, children, ...props }: MeshGradientProps) {
  const p = MESH_PRESETS[preset];
  const [a, b, c, d] = stops ?? p.stops;
  const dark = preset === "midnight";
  const lineColor = dark ? "rgb(255 255 255 / .06)" : "rgb(0 0 0 / .05)";
  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      style={{
        background: [
          `radial-gradient(at 0% 0%, ${a} 0px, transparent 55%)`,
          `radial-gradient(at 100% 0%, ${b} 0px, transparent 55%)`,
          `radial-gradient(at 100% 100%, ${c} 0px, transparent 55%)`,
          `radial-gradient(at 0% 100%, ${d} 0px, transparent 55%)`,
          base ?? p.base,
        ].join(", "),
      }}
      {...props}
    >
      {grid > 0 && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
          style={{
            backgroundImage: `linear-gradient(${lineColor} 1px, transparent 1px), linear-gradient(90deg, ${lineColor} 1px, transparent 1px)`,
            backgroundSize: `${grid}px ${grid}px`,
          }}
        />
      )}
      {children && <div className="relative z-10 size-full">{children}</div>}
    </div>
  );
}
