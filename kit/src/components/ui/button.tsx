import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { CircleNotch } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  [
    "inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium",
    "transition-[background-color,border-color,color,transform,box-shadow] duration-150 ease-out active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-45",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        /** Solid accent. The one main action on a screen. */
        primary: "bg-primary text-primary-fg hover:bg-primary-hover",
        /** Bordered surface. Secondary actions. */
        secondary: "border border-line bg-surface text-fg hover:border-line-strong hover:bg-surface-hover",
        /** Alias of secondary, for code that says "outline". */
        outline: "border border-line bg-transparent text-fg hover:border-line-strong hover:bg-surface-hover",
        /** Filled neutral, no border. */
        soft: "bg-canvas-subtle text-fg hover:bg-surface-hover",
        ghost: "text-fg-body hover:bg-surface-hover hover:text-fg",
        danger: "bg-tint-red text-ink-red hover:brightness-[0.97]",
        /** Solid red for destructive confirmations. */
        destructive: "bg-ink-red text-white hover:brightness-110",
        /** Accent with a soft gradient and glow. Expressive; use sparingly. */
        gradient:
          "bg-[linear-gradient(135deg,var(--primary),color-mix(in_oklab,var(--primary)_70%,var(--chart-1)))] text-primary-fg shadow-[0_6px_18px_-6px_color-mix(in_oklab,var(--primary)_60%,transparent)] hover:brightness-110",
        link: "text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg active:scale-100",
      },
      size: {
        xs: "h-7 gap-1.5 px-2.5 text-xs [&_svg]:size-3",
        sm: "h-8 px-3 text-[13px] [&_svg]:size-3.5",
        md: "h-9 px-4 text-sm [&_svg]:size-4",
        lg: "h-11 px-5 text-[15px] [&_svg]:size-4",
        xl: "h-13 gap-2.5 px-7 text-base [&_svg]:size-5",
        icon: "size-9 [&_svg]:size-4",
        "icon-sm": "size-8 [&_svg]:size-3.5",
        "icon-lg": "size-11 [&_svg]:size-5",
      },
      /** Corner shape, independent of the theme's radius. */
      shape: {
        default: "",
        pill: "rounded-full",
        square: "rounded-none",
      },
      /** Stretch to the container's width. */
      block: { true: "w-full" },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: { variant: "primary", size: "md", shape: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render the child element (e.g. an <a>) with button styles. */
  asChild?: boolean;
  /** Shows a spinner and disables the button. */
  loading?: boolean;
  /** Icon before the label (hidden while loading). */
  leftIcon?: React.ReactNode;
  /** Icon after the label. */
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, shape, block, asChild = false, loading = false, leftIcon, rightIcon, disabled, children, ...props },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, shape, block }), className)}
        disabled={asChild ? undefined : disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {loading ? <CircleNotch weight="bold" className="animate-spin" /> : leftIcon}
            {children}
            {!loading && rightIcon}
          </>
        )}
      </Comp>
    );
  },
);
Button.displayName = "Button";
