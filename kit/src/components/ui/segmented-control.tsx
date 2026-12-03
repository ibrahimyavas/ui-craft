import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { cn } from "@/lib/utils";

export interface SegmentedOption<T extends string = string> {
  value: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  /** Needed when the label is icon-only. */
  "aria-label"?: string;
}

export interface SegmentedControlProps<T extends string = string> {
  options: SegmentedOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  size?: "sm" | "md";
  /** Stretch to fill the container, segments share the width. */
  fullWidth?: boolean;
  className?: string;
  "aria-label"?: string;
}

/** Pick exactly one value. For switching panels of content, use Tabs instead. */
export function SegmentedControl<T extends string = string>({
  options,
  value,
  onValueChange,
  size = "md",
  fullWidth,
  className,
  ...props
}: SegmentedControlProps<T>) {
  return (
    <ToggleGroupPrimitive.Root
      type="single"
      value={value}
      // Radix allows deselecting; a segmented control always has a value.
      onValueChange={(v) => v && onValueChange(v as T)}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-lg border border-line bg-canvas-subtle p-0.5",
        fullWidth && "flex w-full",
        className,
      )}
      {...props}
    >
      {options.map((o) => (
        <ToggleGroupPrimitive.Item
          key={o.value}
          value={o.value}
          disabled={o.disabled}
          aria-label={o["aria-label"]}
          className={cn(
            "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md font-medium text-fg-muted transition-colors",
            "hover:text-fg disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-4",
            "data-[state=on]:bg-surface data-[state=on]:text-fg data-[state=on]:shadow-soft data-[state=on]:ring-1 data-[state=on]:ring-line",
            size === "sm" ? "h-6 px-2.5 text-xs [&_svg]:size-3.5" : "h-7 px-3 text-sm",
            fullWidth && "flex-1",
          )}
        >
          {o.icon}
          {o.label}
        </ToggleGroupPrimitive.Item>
      ))}
    </ToggleGroupPrimitive.Root>
  );
}
