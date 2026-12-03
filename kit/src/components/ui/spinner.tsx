import * as React from "react";
import { cn } from "@/lib/utils";

const sizes = { xs: 12, sm: 16, md: 20, lg: 28 } as const;

export interface SpinnerProps extends React.SVGAttributes<SVGSVGElement> {
  size?: keyof typeof sizes;
  /** Read by screen readers. */
  label?: string;
}

/** A thin arc that spins. Inherits the text color. */
export function Spinner({ size = "sm", label = "Loading", className, ...props }: SpinnerProps) {
  const px = sizes[size];
  return (
    <span role="status" className="inline-flex">
      <svg
        width={px}
        height={px}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
        className={cn("animate-spin text-fg-muted [animation-duration:900ms]", className)}
        {...props}
      >
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeOpacity="0.18" strokeWidth="2.5" />
        <path d="M21.5 12A9.5 9.5 0 0 0 12 2.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}
