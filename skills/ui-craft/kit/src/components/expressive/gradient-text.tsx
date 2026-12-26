import * as React from "react";
import { cn } from "@/lib/utils";
import "./expressive.css";

export interface GradientTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  colors?: string[];
  /** Seconds per cycle. */
  duration?: number;
  /** Swing back and forth instead of looping in one direction. */
  yoyo?: boolean;
  /** Pause while hovered. */
  pauseOnHover?: boolean;
  /** Draws the same gradient as a thin pill border around the text. */
  border?: boolean;
  as?: React.ElementType;
}

/** Text filled with a moving gradient. Falls back to a still gradient with reduced motion. */
export function GradientText({
  colors = ["#5227ff", "#ff9ffc", "#b497cf", "#5227ff"],
  duration = 8,
  yoyo,
  pauseOnHover,
  border,
  as: Comp = "span",
  className,
  style,
  children,
  ...props
}: GradientTextProps) {
  const gradient = `linear-gradient(90deg, ${colors.join(", ")})`;
  const animation = yoyo ? `xp-gradient-yoyo ${duration}s ease-in-out infinite` : `xp-gradient-pan ${duration}s linear infinite`;
  const anim: React.CSSProperties = { backgroundImage: gradient, backgroundSize: "200% 100%", animation };

  return (
    <Comp
      className={cn("relative inline-block", border && "rounded-full px-4 py-1", pauseOnHover && "[&:hover_*]:[animation-play-state:paused] hover:[animation-play-state:paused]", className)}
      style={style}
      {...props}
    >
      {border && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full p-px [mask-composite:exclude] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)]"
          style={anim}
        />
      )}
      <span className="bg-clip-text text-transparent [-webkit-background-clip:text]" style={anim}>
        {children}
      </span>
    </Comp>
  );
}
