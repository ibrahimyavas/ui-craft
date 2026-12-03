import * as React from "react";
import { cn } from "@/lib/utils";

export interface SpotlightBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Spotlight color. */
  color?: string;
  /** Spotlight radius in pixels. */
  size?: number;
  /** Show the faint grid the light reveals. */
  grid?: boolean;
  base?: string;
}

/**
 * A soft light that follows the pointer and lifts a hidden grid out of the dark.
 * Updates CSS variables directly, so moving the pointer never re-renders React.
 */
export function SpotlightBackground({
  color = "rgb(120 140 255 / 0.22)",
  size = 420,
  grid = true,
  base = "#07080c",
  className,
  children,
  ...props
}: SpotlightBackgroundProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--sx", `${e.clientX - r.left}px`);
      el.style.setProperty("--sy", `${e.clientY - r.top}px`);
      el.style.setProperty("--so", "1");
    };
    const leave = () => el.style.setProperty("--so", "0");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const light = `radial-gradient(${size}px circle at var(--sx) var(--sy), ${color}, transparent 70%)`;
  const lines = "linear-gradient(rgb(255 255 255 / .09) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / .09) 1px, transparent 1px)";

  return (
    <div
      ref={ref}
      className={cn("relative isolate overflow-hidden", className)}
      style={{ background: base, "--sx": "50%", "--sy": "30%", "--so": "0.6" } as React.CSSProperties}
      {...props}
    >
      {/* Resting vignette so the surface is never flat. */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${color}, transparent 70%)` }} />
      {grid && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            backgroundImage: lines,
            backgroundSize: "44px 44px",
            opacity: "var(--so)",
            maskImage: `radial-gradient(${size}px circle at var(--sx) var(--sy), black, transparent 75%)`,
            WebkitMaskImage: `radial-gradient(${size}px circle at var(--sx) var(--sy), black, transparent 75%)`,
          }}
        />
      )}
      <div aria-hidden className="pointer-events-none absolute inset-0 transition-opacity duration-500" style={{ background: light, opacity: "var(--so)" }} />
      {children && <div className="relative z-10 size-full">{children}</div>}
    </div>
  );
}
