import * as React from "react";
import { cn } from "@/lib/utils";
import { useCanvasLoop } from "./use-canvas-loop";

export const ASCII_TONES = {
  silver: { bg: "#06080e", ink: "240, 244, 255" },
  emerald: { bg: "#03100b", ink: "52, 211, 153" },
  cyan: { bg: "#030c12", ink: "56, 189, 248" },
  amber: { bg: "#100a02", ink: "251, 191, 36" },
  paper: { bg: "#fbfbfa", ink: "47, 52, 55" },
} as const;

export interface AsciiWavesProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Characters from lightest to densest. */
  charset?: string;
  tone?: keyof typeof ASCII_TONES;
  /** Distance between characters in CSS pixels. */
  cell?: number;
  speed?: number;
  interactive?: boolean;
}

/** An undulating field of characters; brighter, denser glyphs mark the wave crests. */
export function AsciiWaves({ charset = " .:-=+*#%@", tone = "silver", cell = 14, speed = 1, interactive = true, className, children, ...props }: AsciiWavesProps) {
  const t = ASCII_TONES[tone];
  const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;

  const ref = useCanvasLoop(
    ({ ctx, width, height, time, pointer }) => {
      ctx.fillStyle = t.bg;
      ctx.fillRect(0, 0, width, height);
      const step = cell * dpr;
      ctx.font = `${Math.round(10 * dpr)}px ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const cols = Math.ceil(width / step) + 1;
      const rows = Math.ceil(height / step) + 1;
      const reach = 200 * dpr;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * step;
          const y = j * step;
          let v = (Math.sin(i * 0.15 + time * 1.2) + Math.cos(j * 0.12 - time * 0.9) + Math.sin((i + j) * 0.08 + time * 1.5)) / 3;
          if (pointer) {
            const d = Math.hypot(x - pointer.x, y - pointer.y);
            if (d < reach) v += (1 - d / reach) * 0.8;
          }
          const n = Math.max(0, Math.min(1, (v + 1) / 2));
          const ch = charset[Math.floor(n * (charset.length - 1))];
          if (ch === " ") continue;
          ctx.fillStyle = `rgba(${t.ink}, ${0.15 + n * 0.85})`;
          ctx.fillText(ch, x, y);
        }
      }
    },
    { scale: dpr, speed, interactive },
  );

  return (
    <div className={cn("relative isolate overflow-hidden", className)} style={{ background: t.bg }} {...props}>
      <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
      {children && <div className="relative z-10 size-full">{children}</div>}
    </div>
  );
}
