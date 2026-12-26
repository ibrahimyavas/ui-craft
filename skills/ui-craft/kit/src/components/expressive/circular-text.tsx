import * as React from "react";
import { cn } from "@/lib/utils";
import "./expressive.css";

export interface CircularTextProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  text: string;
  /** Diameter in pixels. */
  size?: number;
  /** Seconds per turn. */
  duration?: number;
  /** What hovering does. */
  onHover?: "none" | "pause" | "speed-up" | "slow-down";
  /** Something in the middle, e.g. an icon or a logo. */
  center?: React.ReactNode;
  fontSize?: number;
}

/** Text set around a circle that slowly turns, the classic "scroll down" badge. */
export function CircularText({ text, size = 160, duration = 20, onHover = "speed-up", center, fontSize = 13, className, ...props }: CircularTextProps) {
  const id = React.useId().replace(/:/g, "");
  const [hover, setHover] = React.useState(false);
  const r = size / 2 - fontSize;
  const speed = hover ? (onHover === "speed-up" ? duration / 4 : onHover === "slow-down" ? duration * 3 : duration) : duration;

  return (
    <div
      role="img"
      aria-label={text}
      className={cn("relative inline-grid shrink-0 place-items-center", className)}
      style={{ width: size, height: size }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...props}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 size-full"
        style={{
          animation: `xp-spin ${speed}s linear infinite`,
          animationPlayState: hover && onHover === "pause" ? "paused" : "running",
        }}
        aria-hidden
      >
        <defs>
          <path id={id} d={`M ${size / 2},${size / 2} m -${r},0 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 -${r * 2},0`} />
        </defs>
        <text fill="currentColor" style={{ fontSize, fontFamily: "var(--font-code)", letterSpacing: "0.18em", textTransform: "uppercase" }}>
          <textPath href={`#${id}`} textLength={2 * Math.PI * r - fontSize * 0.5} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      {center && <span className="relative">{center}</span>}
    </div>
  );
}
