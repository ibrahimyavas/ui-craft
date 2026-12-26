import * as React from "react";
import { CaretDown, List } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavEntry {
  label: string;
  href?: string;
  /** Turns the entry into a menu with these links. */
  children?: NavLink[];
}

export interface SiteHeaderProps {
  brand?: React.ReactNode;
  brandHref?: string;
  nav?: NavEntry[];
  /** Label of the current entry. */
  active?: string;
  actions?: React.ReactNode;
  /** Sticky with backdrop blur. Turn off for previews. */
  sticky?: boolean;
}

/**
 * Marketing header: brand, links with optional menus, actions.
 * Collapses into a side sheet in narrow containers.
 */
export function SiteHeader({
  brand = <span className="font-serif text-2xl tracking-[-0.02em] text-fg">Ledger</span>,
  brandHref = "#",
  nav = [
    {
      label: "Product",
      children: [
        { label: "Invoices", href: "#", description: "Create, send and track" },
        { label: "Reminders", href: "#", description: "Automatic, polite follow-ups" },
        { label: "Client portal", href: "#", description: "One link for every client" },
        { label: "Reports", href: "#", description: "Cash flow at a glance" },
      ],
    },
    { label: "Pricing", href: "#" },
    { label: "Customers", href: "#" },
    {
      label: "Resources",
      children: [
        { label: "Guides", href: "#", description: "Getting paid on time" },
        { label: "Templates", href: "#", description: "Invoices and contracts" },
        { label: "Changelog", href: "#" },
        { label: "Help center", href: "#" },
      ],
    },
  ],
  active,
  actions = (
    <>
      <Button variant="ghost" size="sm" asChild>
        <a href="#">Sign in</a>
      </Button>
      <Button size="sm" asChild>
        <a href="#">Start free</a>
      </Button>
    </>
  ),
  sticky = true,
}: SiteHeaderProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <header
      className={cn(
        "@container z-40 w-full border-b border-line bg-canvas/80 backdrop-blur-md",
        sticky ? "sticky top-0" : "relative",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-5 @3xl:px-10">
        <a href={brandHref} className="shrink-0">
          {brand}
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 @3xl:flex">
          {nav.map((entry) =>
            entry.children ? (
              <Popover key={entry.label}>
                <PopoverTrigger className="group flex items-center gap-1 rounded-md px-3 py-2 text-sm text-fg-muted outline-none transition-colors hover:text-fg data-[state=open]:text-fg">
                  {entry.label}
                  <CaretDown weight="bold" className="size-3 transition-transform group-data-[state=open]:rotate-180" />
                </PopoverTrigger>
                <PopoverContent align="start" className="grid w-[30rem] grid-cols-2 gap-1 p-2">
                  {entry.children.map((c) => (
                    <a key={c.label} href={c.href} className="flex flex-col gap-0.5 rounded-lg p-3 transition-colors hover:bg-surface-hover">
                      <span className="text-sm font-medium text-fg">{c.label}</span>
                      {c.description && <span className="text-[13px] text-fg-muted">{c.description}</span>}
                    </a>
                  ))}
                </PopoverContent>
              </Popover>
            ) : (
              <a
                key={entry.label}
                href={entry.href}
                aria-current={active === entry.label ? "page" : undefined}
                className={cn("rounded-md px-3 py-2 text-sm text-fg-muted transition-colors hover:text-fg", active === entry.label && "text-fg")}
              >
                {entry.label}
              </a>
            ),
          )}
        </nav>

        <div className="ml-auto hidden items-center gap-2 @3xl:flex">{actions}</div>

        <Button variant="ghost" size="icon" className="-mr-2 ml-auto @3xl:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
          <List weight="bold" />
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent side="right" className="bg-canvas">
          <DialogTitle className="sr-only">Menu</DialogTitle>
          <div className="flex h-16 items-center px-6">{brand}</div>
          <nav aria-label="Main" className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-4">
            {nav.map((entry) =>
              entry.children ? (
                <div key={entry.label} className="flex flex-col gap-1">
                  <span className="pb-1 font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">{entry.label}</span>
                  {entry.children.map((c) => (
                    <a key={c.label} href={c.href} onClick={() => setOpen(false)} className="py-1.5 text-[15px] text-fg">
                      {c.label}
                    </a>
                  ))}
                </div>
              ) : (
                <a key={entry.label} href={entry.href} onClick={() => setOpen(false)} className="font-serif text-3xl tracking-[-0.02em] text-fg">
                  {entry.label}
                </a>
              ),
            )}
          </nav>
          <div className="flex flex-col gap-2 border-t border-line p-6 [&>*]:w-full">{actions}</div>
        </DialogContent>
      </Dialog>
    </header>
  );
}
