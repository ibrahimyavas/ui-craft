import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export const badgeVariants = cva("inline-flex items-center whitespace-nowrap rounded-full font-medium", {
  variants: {
    tone: {
      neutral: "bg-canvas-subtle text-fg-muted ring-1 ring-inset ring-line",
      red: "bg-tint-red text-ink-red",
      blue: "bg-tint-blue text-ink-blue",
      green: "bg-tint-green text-ink-green",
      yellow: "bg-tint-yellow text-ink-yellow",
      violet: "bg-tint-violet text-ink-violet",
      /** Follows the theme accent. */
      accent: "bg-primary/10 text-primary ring-1 ring-inset ring-primary/20",
      solid: "bg-primary text-primary-fg",
      outline: "text-fg-body ring-1 ring-inset ring-line-strong",
      // Semantic aliases
      success: "bg-tint-green text-ink-green",
      warning: "bg-tint-yellow text-ink-yellow",
      danger: "bg-tint-red text-ink-red",
      info: "bg-tint-blue text-ink-blue",
      brand: "bg-primary/10 text-primary ring-1 ring-inset ring-primary/20",
      purple: "bg-tint-violet text-ink-violet",
    },
    size: {
      sm: "h-[18px] gap-1 px-1.5 text-[10px]",
      md: "h-5 gap-1.5 px-2 text-[11px]",
      lg: "h-6 gap-1.5 px-2.5 text-xs",
    },
    /** "upper" is the editorial default; use "normal" for longer labels. */
    casing: {
      upper: "uppercase tracking-[0.05em]",
      normal: "normal-case tracking-normal",
    },
    shape: {
      pill: "rounded-full",
      square: "rounded-[4px]",
    },
  },
  defaultVariants: { tone: "neutral", size: "md", casing: "upper", shape: "pill" },
});

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  /** Small leading status dot in the current text color. */
  dot?: boolean;
  /** Pulse the dot, for live states. */
  pulse?: boolean;
  /** Leading icon. */
  icon?: React.ReactNode;
  /** Shows a remove button that calls this. */
  onRemove?: () => void;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, tone, size, casing, shape, dot, pulse, icon, onRemove, children, ...props }, ref) => (
    <span ref={ref} className={cn(badgeVariants({ tone, size, casing, shape }), "[&_svg]:size-3 [&_svg]:shrink-0", className)} {...props}>
      {dot && (
        <span aria-hidden className="relative flex size-1.5">
          {pulse && <span className="absolute inset-0 animate-ping rounded-full bg-current opacity-60" />}
          <span className="relative size-1.5 rounded-full bg-current" />
        </span>
      )}
      {icon}
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={typeof children === "string" ? `Remove ${children}` : "Remove"}
          className="-mr-0.5 grid size-3.5 place-items-center rounded-full opacity-60 transition-opacity hover:opacity-100"
        >
          <X weight="bold" className="!size-2.5" />
        </button>
      )}
    </span>
  ),
);
Badge.displayName = "Badge";
