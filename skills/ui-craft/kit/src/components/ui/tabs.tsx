import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

type TabsVariant = "underline" | "segmented" | "pills";
const VariantContext = React.createContext<TabsVariant>("underline");

export const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root> & { variant?: TabsVariant }
>(({ variant = "underline", ...props }, ref) => (
  <VariantContext.Provider value={variant}>
    <TabsPrimitive.Root ref={ref} {...props} />
  </VariantContext.Provider>
));
Tabs.displayName = "Tabs";

export const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => {
  const variant = React.useContext(VariantContext);
  return (
    <TabsPrimitive.List
      ref={ref}
      className={cn(
        variant === "underline" && "flex items-center gap-6 overflow-x-auto overflow-y-hidden shadow-[inset_0_-1px_0_var(--line)] [scrollbar-width:none]",
        variant === "segmented" && "inline-flex items-center gap-0.5 rounded-lg border border-line bg-canvas-subtle p-0.5",
        variant === "pills" && "flex flex-wrap items-center gap-1.5",
        className,
      )}
      {...props}
    />
  );
});
TabsList.displayName = "TabsList";

export const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => {
  const variant = React.useContext(VariantContext);
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-fg-muted transition-colors",
        "hover:text-fg disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-4",
        variant === "underline" &&
          "h-10 data-[state=active]:text-fg data-[state=active]:shadow-[inset_0_-1.5px_0_var(--fg)]",
        variant === "segmented" &&
          "h-7 rounded-md px-3 data-[state=active]:bg-surface data-[state=active]:text-fg data-[state=active]:shadow-soft data-[state=active]:ring-1 data-[state=active]:ring-line",
        variant === "pills" &&
          "h-8 rounded-full px-3.5 ring-1 ring-line hover:bg-surface-hover data-[state=active]:bg-primary data-[state=active]:text-primary-fg data-[state=active]:ring-primary",
        className,
      )}
      {...props}
    />
  );
});
TabsTrigger.displayName = "TabsTrigger";

export const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn("pt-6 outline-none data-[state=active]:animate-fade-in", className)}
    {...props}
  />
));
TabsContent.displayName = "TabsContent";
