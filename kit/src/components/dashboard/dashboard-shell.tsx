import * as React from "react";
import { Bell, List, SignOut, User, Gear } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { SidebarContent, SidebarFooter, SidebarHeader, SidebarItem, SidebarMobile, SidebarSection } from "@/components/ui/sidebar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface ShellNavItem {
  label: string;
  icon?: React.ReactNode;
  href?: string;
  active?: boolean;
  trailing?: React.ReactNode;
  onClick?: () => void;
}

export interface ShellNavGroup {
  title?: string;
  items: ShellNavItem[];
}

export interface ShellNotification {
  id: string;
  title: string;
  time: string;
  unread?: boolean;
}

export interface DashboardShellProps {
  brand?: React.ReactNode;
  nav: ShellNavGroup[];
  /** Pinned to the bottom of the sidebar. */
  footerNav?: ShellNavItem[];
  user: { name: string; email: string; avatar?: string };
  title: React.ReactNode;
  /** Right side of the top bar, before notifications. */
  actions?: React.ReactNode;
  notifications?: ShellNotification[];
  onSignOut?: () => void;
  children: React.ReactNode;
  className?: string;
}

/**
 * App frame: sidebar, top bar with notifications and account menu, scrolling content.
 * Uses container queries, so it also works inside a preview frame or a split view.
 */
export function DashboardShell({
  brand = <span className="font-serif text-xl tracking-[-0.02em] text-fg">Ledger</span>,
  nav,
  footerNav = [],
  user,
  title,
  actions,
  notifications = [],
  onSignOut,
  children,
  className,
}: DashboardShellProps) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const unread = notifications.filter((n) => n.unread).length;

  const navContent = (onNavigate?: () => void) => (
    <>
      <SidebarContent>
        {nav.map((g, i) => (
          <SidebarSection key={g.title ?? i} title={g.title}>
            {g.items.map((item) => (
              <NavItem key={item.label} item={item} onNavigate={onNavigate} />
            ))}
          </SidebarSection>
        ))}
      </SidebarContent>
      {footerNav.length > 0 && (
        <SidebarFooter>
          {footerNav.map((item) => (
            <NavItem key={item.label} item={item} onNavigate={onNavigate} />
          ))}
        </SidebarFooter>
      )}
    </>
  );

  return (
    <div className={cn("@container flex min-h-[40rem] w-full bg-canvas", className)}>
      <aside className="hidden w-56 shrink-0 flex-col border-r border-line @4xl:flex">
        <SidebarHeader>{brand}</SidebarHeader>
        {navContent()}
      </aside>

      <SidebarMobile open={menuOpen} onOpenChange={setMenuOpen}>
        <SidebarHeader>{brand}</SidebarHeader>
        {navContent(() => setMenuOpen(false))}
      </SidebarMobile>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line px-4 @3xl:px-6">
          <Button variant="ghost" size="icon-sm" className="-ml-1.5 @4xl:hidden" aria-label="Open navigation" onClick={() => setMenuOpen(true)}>
            <List weight="bold" />
          </Button>
          <h1 className="truncate text-[15px] font-medium text-fg">{title}</h1>
          <div className="ml-auto flex items-center gap-1.5">
            {actions}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon-sm" aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`} className="relative">
                  <Bell weight="bold" />
                  {unread > 0 && <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-ink-red ring-2 ring-canvas" />}
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-80 p-0">
                <div className="flex items-center justify-between border-b border-line px-4 py-3">
                  <span className="text-sm font-medium text-fg">Notifications</span>
                  {unread > 0 && <span className="font-mono text-[11px] text-fg-muted">{unread} new</span>}
                </div>
                <ul className="max-h-80 divide-y divide-line overflow-y-auto">
                  {notifications.length ? (
                    notifications.map((n) => (
                      <li key={n.id} className="flex gap-3 px-4 py-3">
                        <span className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", n.unread ? "bg-ink-blue" : "bg-transparent")} />
                        <div className="flex flex-col gap-0.5">
                          <span className={cn("text-[13px]", n.unread ? "text-fg" : "text-fg-muted")}>{n.title}</span>
                          <span className="font-mono text-[11px] text-fg-subtle">{n.time}</span>
                        </div>
                      </li>
                    ))
                  ) : (
                    <li className="px-4 py-8 text-center text-[13px] text-fg-muted">You're all caught up.</li>
                  )}
                </ul>
              </PopoverContent>
            </Popover>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button type="button" aria-label="Account menu" className="rounded-full outline-offset-2">
                  <Avatar name={user.name} src={user.avatar} size="sm" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="normal-case tracking-normal">
                  <span className="block text-sm font-medium text-fg">{user.name}</span>
                  <span className="block text-xs font-normal text-fg-muted">{user.email}</span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User weight="bold" /> Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Gear weight="bold" /> Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={onSignOut}>
                  <SignOut weight="bold" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="min-w-0 flex-1 p-4 @3xl:p-6">{children}</main>
      </div>
    </div>
  );
}

function NavItem({ item, onNavigate }: { item: ShellNavItem; onNavigate?: () => void }) {
  const onClick = () => {
    item.onClick?.();
    onNavigate?.();
  };
  return item.href ? (
    <SidebarItem href={item.href} icon={item.icon} active={item.active} trailing={item.trailing} onClick={onClick}>
      {item.label}
    </SidebarItem>
  ) : (
    <SidebarItem icon={item.icon} active={item.active} trailing={item.trailing} onClick={onClick}>
      {item.label}
    </SidebarItem>
  );
}
