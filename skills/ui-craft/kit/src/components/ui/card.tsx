import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { CaretDown } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export const cardVariants = cva("rounded-xl text-fg-body", {
  variants: {
    variant: {
      default: "border border-line bg-surface",
      muted: "border border-line bg-canvas-subtle",
      /** Frosted, for cards over images or color. */
      glass: "border border-white/40 bg-surface/70 backdrop-blur-md",
      /** No border, no fill: groups content without a box. */
      flat: "bg-transparent",
      elevated: "border border-line bg-surface shadow-overlay",
      dashed: "border border-dashed border-line-strong bg-transparent",
    },
  },
  defaultVariants: { variant: "default" },
});

export interface CardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {
  /** Adds the soft lift on hover. Use for clickable cards. */
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, interactive, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        cardVariants({ variant }),
        interactive &&
          "cursor-pointer transition-[box-shadow,border-color] duration-200 hover:border-line-strong hover:shadow-soft",
        className,
      )}
      {...props}
    />
  ),
);
Card.displayName = "Card";

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** "stack": title over description (default). "bar": one row with a bottom border, for dashboards. */
  variant?: "stack" | "bar";
  /** Clicking the header toggles the card. Pair with isCollapsed on CardBody/CardFooter. */
  collapsible?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  /** Shown at the right end of the header, e.g. a badge or a menu. */
  badgeContent?: React.ReactNode;
}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, variant = "stack", collapsible, isCollapsed, onToggleCollapse, badgeContent, children, ...props }, ref) => {
    const bar = variant === "bar";
    return (
      <div
        ref={ref}
        className={cn(
          bar
            ? "flex items-center justify-between gap-4 border-b border-line px-6 py-4"
            : "flex flex-col gap-1.5 px-6 pt-6 sm:px-8 sm:pt-8",
          collapsible && "cursor-pointer select-none transition-colors hover:bg-surface-hover/60",
          bar && isCollapsed && "border-b-0",
          className,
        )}
        onClick={collapsible ? onToggleCollapse : undefined}
        aria-expanded={collapsible ? !isCollapsed : undefined}
        {...props}
      >
        {bar ? <div className="flex min-w-0 flex-1 items-center justify-between gap-2">{children}</div> : children}
        {(badgeContent || collapsible) && (
          <div className={cn("flex shrink-0 items-center gap-2", !bar && "absolute right-5 top-5")}>
            {badgeContent}
            {collapsible && (
              <span aria-hidden className="grid size-6 place-items-center rounded-md text-fg-subtle">
                <CaretDown weight="bold" className={cn("size-3.5 transition-transform duration-200", !isCollapsed && "rotate-180")} />
              </span>
            )}
          </div>
        )}
      </div>
    );
  },
);
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-base font-semibold tracking-[-0.01em] text-fg", className)}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-sm text-fg-muted", className)} {...props} />
));
CardDescription.displayName = "CardDescription";

export interface CardSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Hide this section (collapsible cards). */
  isCollapsed?: boolean;
}

export const CardBody = React.forwardRef<HTMLDivElement, CardSectionProps>(({ className, isCollapsed, ...props }, ref) =>
  isCollapsed ? null : <div ref={ref} className={cn("px-6 py-6 sm:px-8", className)} {...props} />,
);
CardBody.displayName = "CardBody";

/** Alias of CardBody, for code that says CardContent. */
export const CardContent = CardBody;

export const CardFooter = React.forwardRef<HTMLDivElement, CardSectionProps>(({ className, isCollapsed, ...props }, ref) =>
  isCollapsed ? null : (
    <div ref={ref} className={cn("flex items-center gap-3 border-t border-line px-6 py-4 sm:px-8", className)} {...props} />
  ),
);
CardFooter.displayName = "CardFooter";
