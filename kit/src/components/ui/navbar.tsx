import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

/** Sticky top bar with a faint backdrop blur and a hairline bottom border. */
export const Navbar = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, children, ...props }, ref) => (
    <header
      ref={ref}
      className={cn(
        "sticky top-0 z-40 w-full border-b border-line bg-canvas/80 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/70",
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex h-14 w-full items-center gap-4 px-4 sm:px-6">{children}</div>
    </header>
  ),
);
Navbar.displayName = "Navbar";

export const NavbarBrand = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { asChild?: boolean }
>(({ className, asChild, ...props }, ref) => {
  const Comp = asChild ? Slot : "a";
  return (
    <Comp
      ref={ref}
      className={cn("flex shrink-0 items-center gap-2 font-serif text-xl tracking-[-0.02em] text-fg", className)}
      {...props}
    />
  );
});
NavbarBrand.displayName = "NavbarBrand";

/** Inline links, hidden below `md` (put a menu button in NavbarActions for mobile). */
export function NavbarLinks({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return <nav className={cn("hidden items-center gap-1 md:flex", className)} {...props} />;
}

export const NavbarLink = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { active?: boolean; asChild?: boolean }
>(({ className, active, asChild, ...props }, ref) => {
  const Comp = asChild ? Slot : "a";
  return (
    <Comp
      ref={ref}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-md px-2.5 py-1.5 text-sm text-fg-muted transition-colors hover:text-fg",
        active && "text-fg",
        className,
      )}
      {...props}
    />
  );
});
NavbarLink.displayName = "NavbarLink";

export function NavbarActions({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("ml-auto flex items-center gap-2", className)} {...props} />;
}
