// ui-craft: gradient + texture hero background built from a palette's 5 stops.
import * as React from "react";
import { cn } from "@/lib/utils";
import "../hero-motion.css";

export const TEXTURES = [
  "hatching", "flow-lines", "film-grain", "digits", "ring-halftone",
  "engraving", "triangle-dots", "led-matrix", "hex-dots", "fluted-glass",
  "wave-lines", "contour-bands", "ascii", "braille", "mezzotint",
  "diamond-dots", "bayer-dither", "pixel-dither", "crt-scanlines", "halftone",
] as const;
export type TextureName = (typeof TEXTURES)[number];

export interface GradientTextureBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Any CSS background. With a generated theme: "var(--gradient-kyoto-dusk)". */
  gradient?: string;
  /** Texture drawn over the gradient. */
  texture?: TextureName | "none";
  /** Slow drift (or grain jitter) of the texture. Pauses off-screen and under reduced motion. */
  drift?: boolean;
  /** Texture strength, 0 to 1. */
  textureOpacity?: number;
  /** Gradient direction in degrees. Ignored when `gradient` is a full CSS value. */
  angle?: number;
  /** Five stops; used when `gradient` is not given. */
  stops?: string[];
}

/**
 * Full-bleed gradient with one of the 20 ui-craft textures on top.
 * Put content inside as children; it sits above both layers.
 */
export const GradientTextureBackground = React.forwardRef<HTMLDivElement, GradientTextureBackgroundProps>(
  (
    {
      gradient,
      texture = "halftone",
      drift = true,
      textureOpacity = 0.6,
      angle = 180,
      stops = ["#0F1B3D", "#2B4C8C", "#7FA0C8", "#E8A070", "#E8641E"],
      className,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const local = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => local.current as HTMLDivElement);

    React.useEffect(() => {
      const el = local.current;
      if (!el || !drift || !("IntersectionObserver" in window)) return;
      const io = new IntersectionObserver(([entry]) => el.toggleAttribute("data-paused", !entry.isIntersecting));
      io.observe(el);
      return () => io.disconnect();
    }, [drift]);

    const background = gradient ?? `linear-gradient(${angle}deg, ${stops.map((s, i) => `${s} ${(i * 100) / (stops.length - 1)}%`).join(", ")})`;

    return (
      <div ref={local} className={cn("relative isolate min-h-80 overflow-hidden", className)} style={style} {...props}>
        <div aria-hidden className="absolute inset-0 -z-20" style={{ background }} />
        {texture !== "none" && (
          <div
            aria-hidden
            className={cn("tex-layer absolute -inset-[8%] -z-10", `tex-${texture}`, drift && "tex-drift")}
            style={{ ["--tex-opacity" as string]: textureOpacity }}
          />
        )}
        {children}
      </div>
    );
  },
);
GradientTextureBackground.displayName = "GradientTextureBackground";
