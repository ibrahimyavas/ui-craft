import * as React from "react";
import { cn } from "@/lib/utils";

/*
 * Shared pieces for blocks. Blocks use container queries (@3xl:, @5xl:)
 * instead of viewport breakpoints, so they adapt to whatever box they sit in.
 */

export interface BlockShellProps extends React.HTMLAttributes<HTMLElement> {
  /** Vertical rhythm. */
  spacing?: "none" | "sm" | "md" | "lg";
  /** Content max width. */
  width?: "narrow" | "default" | "wide";
  tone?: "canvas" | "subtle" | "surface";
  as?: "section" | "header" | "footer" | "div";
}

export function BlockShell({
  spacing = "lg",
  width = "default",
  tone = "canvas",
  as: Comp = "section",
  className,
  children,
  ...props
}: BlockShellProps) {
  return (
    <Comp
      className={cn(
        "@container relative w-full overflow-hidden text-fg-body",
        tone === "canvas" && "bg-canvas",
        tone === "subtle" && "bg-canvas-subtle",
        tone === "surface" && "bg-surface",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "mx-auto w-full px-5 @3xl:px-10",
          spacing === "sm" && "py-10 @3xl:py-14",
          spacing === "md" && "py-16 @3xl:py-20",
          spacing === "lg" && "py-20 @3xl:py-28",
          width === "narrow" && "max-w-3xl",
          width === "default" && "max-w-6xl",
          width === "wide" && "max-w-7xl",
        )}
      >
        {children}
      </div>
    </Comp>
  );
}

export interface SectionHeadingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "start" | "center";
  /** Heading level for the title. */
  level?: 1 | 2;
}

export function SectionHeading({ eyebrow, title, description, align = "start", level = 2, className, ...props }: SectionHeadingProps) {
  const H = level === 1 ? "h1" : "h2";
  return (
    <div
      className={cn("flex max-w-2xl flex-col gap-4", align === "center" && "mx-auto items-center text-center", className)}
      {...props}
    >
      {eyebrow && <span className="font-mono text-xs uppercase tracking-[0.08em] text-fg-subtle">{eyebrow}</span>}
      <H className="font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-fg @3xl:text-5xl">{title}</H>
      {description && <p className="max-w-xl text-[17px] leading-relaxed text-fg-muted">{description}</p>}
    </div>
  );
}

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export interface PhotoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Wrapper classes (size, radius, aspect ratio). */
  frameClassName?: string;
}

/** Image with the kit's photo treatment: partly desaturated, warm, with fine grain. */
export function Photo({ frameClassName, className, alt = "", ...props }: PhotoProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-xl border border-line bg-canvas-subtle", frameClassName)}>
      <img
        alt={alt}
        loading="lazy"
        className={cn("size-full object-cover grayscale-[40%] sepia-[12%]", className)}
        {...props}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply" style={{ backgroundImage: GRAIN }} />
    </div>
  );
}
