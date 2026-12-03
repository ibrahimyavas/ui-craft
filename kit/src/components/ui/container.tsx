import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const containerVariants = cva("mx-auto w-full px-4 sm:px-6 lg:px-8", {
  variants: {
    size: {
      prose: "max-w-2xl",
      narrow: "max-w-4xl",
      default: "max-w-5xl",
      wide: "max-w-7xl",
      full: "max-w-none",
    },
  },
  defaultVariants: { size: "default" },
});

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {
  as?: React.ElementType;
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size, as: Comp = "div", ...props }, ref) => (
    <Comp ref={ref} className={cn(containerVariants({ size }), className)} {...props} />
  ),
);
Container.displayName = "Container";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Vertical rhythm. "lg" is the editorial default (py-24 / py-32). */
  spacing?: "sm" | "md" | "lg";
}

/** Page section with generous macro-whitespace. */
export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, spacing = "lg", ...props }, ref) => (
    <section
      ref={ref}
      className={cn(
        spacing === "sm" && "py-10 sm:py-12",
        spacing === "md" && "py-16 sm:py-20",
        spacing === "lg" && "py-20 sm:py-24 lg:py-32",
        className,
      )}
      {...props}
    />
  ),
);
Section.displayName = "Section";
