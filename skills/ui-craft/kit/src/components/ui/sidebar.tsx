import * as React from "react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle } from "./dialog";

const SidebarContext = React.createContext<{ collapsed: boolean }>({ collapsed: false });
const useSidebar = () => React.useContext(SidebarContext);

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  /** Icon-only rail. Labels stay available to screen readers. */
  collapsed?: boolean;
}

/**
 * Desktop sidebar (visible from `lg`). Sticky and full height by default;
 * offset it under a navbar with e.g. `className="top-14 h-[calc(100dvh-3.5rem)]"`.
 * For mobile, render the same children inside <SidebarMobile>.
 */
export const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  ({ className, collapsed = false, ...props }, ref) => (
    <SidebarContext.Provider value={{ collapsed }}>
      <aside
        ref={ref}
        data-collapsed={collapsed || undefined}
        className={cn(
          "sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-line bg-canvas lg:flex",
          collapsed ? "w-[3.75rem]" : "w-60",
          className,
        )}
        {...props}
      />
    </SidebarContext.Provider>
  ),
);
Sidebar.displayName = "Sidebar";

export interface SidebarMobileProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  children: React.ReactNode;
}

/** Slide-in sheet for small screens. */
export function SidebarMobile({ open, onOpenChange, title = "Navigation", children }: SidebarMobileProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent side="left" className="bg-canvas">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <SidebarContext.Provider value={{ collapsed: false }}>
          <div className="flex h-full flex-col">{children}</div>
        </SidebarContext.Provider>
      </DialogContent>
    </Dialog>
  );
}

export function SidebarHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { collapsed } = useSidebar();
  return (
    <div
      className={cn("flex h-14 shrink-0 items-center gap-2 px-4", collapsed && "justify-center px-0", className)}
      {...props}
    />
  );
}

export function SidebarContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-3 py-4 [scrollbar-color:var(--line-strong)_transparent] [scrollbar-width:thin]", className)} {...props} />;
}

export function SidebarFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("shrink-0 border-t border-line p-3", className)} {...props} />;
}

export interface SidebarSectionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
}

export function SidebarSection({ title, className, children, ...props }: SidebarSectionProps) {
  const { collapsed } = useSidebar();
  return (
    <div className={cn("flex flex-col gap-0.5", className)} {...props}>
      {title && (
        <div
          className={cn(
            "px-2 pb-1.5 text-[11px] font-medium uppercase tracking-[0.05em] text-fg-subtle",
            collapsed && "sr-only",
          )}
        >
          {title}
        </div>
      )}
      {children}
    </div>
  );
}

type ItemBase = {
  icon?: React.ReactNode;
  active?: boolean;
  /** Trailing count or badge. Hidden when collapsed. */
  trailing?: React.ReactNode;
};

export type SidebarItemProps = ItemBase &
  (
    | ({ href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  );

export function SidebarItem({ icon, active, trailing, className, children, ...props }: SidebarItemProps) {
  const { collapsed } = useSidebar();
  const classes = cn(
    "group flex h-8 w-full items-center gap-2.5 rounded-md px-2 text-left text-sm text-fg-muted transition-colors",
    "hover:bg-surface-hover hover:text-fg [&_svg]:size-4 [&_svg]:shrink-0",
    active && "bg-surface text-fg ring-1 ring-line",
    collapsed && "justify-center px-0",
    className,
  );
  const label = typeof children === "string" ? children : undefined;
  const inner = (
    <>
      {icon}
      <span className={cn(collapsed ? "sr-only" : "min-w-0 flex-1 truncate")}>{children}</span>
      {trailing != null && !collapsed && (
        <span className="ml-auto font-mono text-[11px] text-fg-subtle">{trailing}</span>
      )}
    </>
  );

  if (props.href !== undefined) {
    return (
      <a
        aria-current={active ? "page" : undefined}
        title={collapsed ? label : undefined}
        className={classes}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      title={collapsed ? label : undefined}
      className={classes}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {inner}
    </button>
  );
}
