// ui-craft: hero headline that rises word by word from behind a mask, plus a matching follower.
import * as React from "react";
import { cn } from "@/lib/utils";
import "../hero-motion.css";

export interface SplitHeadlineProps extends React.HTMLAttributes<HTMLHeadingElement> {
  text?: string;
  /** Split into words (≤ 10 words) or lines (use "\n" in `text`). */
  by?: "words" | "lines";
  /** Milliseconds between pieces. Marketing: 60–120. */
  step?: number;
  /** Delay before the first piece, in ms. Keep ≤ 150 so the headline paints early. */
  startAt?: number;
  as?: "h1" | "h2" | "p";
}

/**
 * CSS-only entrance (no hydration needed), so it stays smooth during page load.
 * Pieces are translated, never hidden with opacity, and the whole string is the accessible name.
 */
export const SplitHeadline = React.forwardRef<HTMLHeadingElement, SplitHeadlineProps>(
  ({ text = "Design it once, use it everywhere", by = "words", step = 70, startAt = 0, as: Comp = "h1", className, ...props }, ref) => {
    const pieces = by === "lines" ? text.split("\n") : text.split(/\s+/);
    return (
      <Comp
        ref={ref}
        aria-label={text.replace(/\n/g, " ")}
        className={cn("font-serif text-5xl leading-[1.05] tracking-[-0.02em] text-fg text-balance md:text-7xl", className)}
        {...props}
      >
        {pieces.map((piece, i) => (
          <span
            key={i}
            aria-hidden
            className={cn("inline-block overflow-hidden pb-[0.1em] align-bottom", by === "lines" && "block")}
          >
            <span className="hero-word inline-block" style={{ animationDelay: `${startAt + i * step}ms` }}>
              {piece}
              {by === "words" && i < pieces.length - 1 ? " " : ""}
            </span>
          </span>
        ))}
      </Comp>
    );
  },
);
SplitHeadline.displayName = "SplitHeadline";

export interface HeroRiseProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Start time in ms, usually after the headline's last piece starts. */
  delay?: number;
}

/** Support element (subtitle, CTA row, media) that rises in after the headline. */
export const HeroRise = React.forwardRef<HTMLDivElement, HeroRiseProps>(({ delay = 240, className, style, ...props }, ref) => (
  <div ref={ref} className={cn("hero-rise", className)} style={{ ...style, ["--delay" as string]: `${delay}ms` }} {...props} />
));
HeroRise.displayName = "HeroRise";
