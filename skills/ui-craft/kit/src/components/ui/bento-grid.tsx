import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** Six-column asymmetric grid; items stack to one column on mobile. */
export const BentoGrid = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("grid grid-flow-dense grid-cols-1 gap-3 md:auto-rows-[minmax(11rem,auto)] md:grid-cols-6 md:gap-4", className)}
      {...props}
    />
  ),
);
BentoGrid.displayName = "BentoGrid";

export const bentoItemVariants = cva(
  "relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface p-6 sm:p-8",
  {
    variants: {
      span: {
        2: "md:col-span-2",
        3: "md:col-span-3",
        4: "md:col-span-4",
        6: "md:col-span-6",
      },
      rows: {
        1: "md:row-span-1",
        2: "md:row-span-2",
      },
      tone: {
        surface: "bg-surface",
        muted: "bg-canvas-subtle",
        inverted: "border-primary bg-primary text-primary-fg [&_h3]:text-primary-fg",
      },
    },
    defaultVariants: { span: 2, rows: 1, tone: "surface" },
  },
);

export interface BentoItemProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof bentoItemVariants> {}

export const BentoItem = React.forwardRef<HTMLDivElement, BentoItemProps>(
  ({ className, span, rows, tone, ...props }, ref) => (
    <div ref={ref} className={cn(bentoItemVariants({ span, rows, tone }), className)} {...props} />
  ),
);
BentoItem.displayName = "BentoItem";
