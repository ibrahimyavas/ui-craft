import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

const sizes = {
  sm: { root: "h-4 w-7", thumb: "size-3 data-[state=checked]:translate-x-3" },
  md: { root: "h-5 w-9", thumb: "size-4 data-[state=checked]:translate-x-4" },
  lg: { root: "h-6 w-11", thumb: "size-5 data-[state=checked]:translate-x-5" },
};

export interface SwitchProps extends React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {
  size?: keyof typeof sizes;
}

export const Switch = React.forwardRef<React.ElementRef<typeof SwitchPrimitive.Root>, SwitchProps>(({ className, size = "md", ...props }, ref) => (
  <SwitchPrimitive.Root
    ref={ref}
    className={cn(
      "peer inline-flex shrink-0 cursor-pointer items-center rounded-full p-0.5",
      sizes[size].root,
      "bg-line-strong transition-colors duration-200 data-[state=checked]:bg-primary",
      "disabled:cursor-not-allowed disabled:opacity-45",
      className,
    )}
    {...props}
  >
    <SwitchPrimitive.Thumb
      className={cn(
        "pointer-events-none block rounded-full bg-surface shadow-soft",
        sizes[size].thumb,
        "transition-transform duration-200 ease-out-expo data-[state=checked]:bg-primary-fg",
      )}
    />
  </SwitchPrimitive.Root>
));
Switch.displayName = "Switch";
