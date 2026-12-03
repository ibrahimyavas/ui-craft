import * as React from "react";
import { cn } from "@/lib/utils";
import { useCanvasLoop } from "./use-canvas-loop";

// 8x8 Bayer matrix, normalized to 0..1, for ordered dithering.
const BAYER = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
].map((r) => r.map((v) => v / 64));

/** Four tones, darkest first. */
export const DITHER_PALETTES = {
  electric: ["#030509", "#1e35b8", "#4c8afd", "#ffffff"],
  violet: ["#0a0205", "#ea3393", "#f979e8", "#ffffff"],
  matrix: ["#040802", "#465f06", "#99d334", "#ffffff"],
  mono: ["#070302", "#63554b", "#dbd5d1", "#ffffff"],
  ink: ["#fbfbfa", "#e9e7e2", "#a5a39d", "#2f3437"],
} as const;

// Pack "#rrggbb" into a little-endian ABGR uint32 for ImageData.
function abgr(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return (0xff << 24) | ((n & 0xff) << 16) | (n & 0xff00) | ((n >> 16) & 0xff);
}

export interface DitherWaveProps extends React.HTMLAttributes<HTMLDivElement> {
  palette?: keyof typeof DITHER_PALETTES | [string, string, string, string];
  /** CSS pixels per dither pixel. Higher is chunkier and cheaper. */
  pixelSize?: number;
  speed?: number;
  /** Ripples follow the pointer. */
  interactive?: boolean;
}

/** Flowing bands rendered with ordered dithering. Content goes on top as children. */
export function DitherWave({ palette = "electric", pixelSize = 2, speed = 1, interactive = true, className, children, ...props }: DitherWaveProps) {
  const tones = (typeof palette === "string" ? DITHER_PALETTES[palette] : palette).map(abgr);

  const ref = useCanvasLoop(
    ({ ctx, width: w, height: h, time, pointer }) => {
      const img = ctx.createImageData(w, h);
      const buf = new Uint32Array(img.data.buffer);
      const t = time * 1.2;
      const radius = 70 / pixelSize;
      for (let y = 0; y < h; y++) {
        const ny = y / h;
        const row = BAYER[y % 8];
        for (let x = 0; x < w; x++) {
          const nx = x / w;
          const th = row[x % 8];
          let v =
            (Math.sin(ny * 5.5 + nx * 3.5 - t * 1.5) * 0.45 + Math.cos(ny * 3 - nx * 6 + t * 0.9) * 0.35 + Math.sin((nx + ny) * 7 + t * 1.2) * 0.2 + 1) / 2;
          v = Math.pow(v, 2.2);
          if (pointer) {
            const d = Math.hypot(x - pointer.x, y - pointer.y);
            if (d < radius) v += (1 - d / radius) * 0.45;
          }
          buf[y * w + x] = v > th + 0.38 ? tones[3] : v > th + 0.12 ? tones[2] : v > th * 0.7 ? tones[1] : tones[0];
        }
      }
      ctx.putImageData(img, 0, 0);
    },
    { scale: 1 / pixelSize, speed, interactive },
  );

  const bg = typeof palette === "string" ? DITHER_PALETTES[palette][0] : palette[0];
  return (
    <div className={cn("relative isolate overflow-hidden", className)} style={{ background: bg }} {...props}>
      <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full [image-rendering:pixelated]" />
      {children && <div className="relative z-10 size-full">{children}</div>}
    </div>
  );
}
