import * as React from "react";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BlockShell } from "./block-shell";

export interface HeroSplitProps {
  badge?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  primaryAction?: { label: string; href?: string; onClick?: () => void };
  secondaryAction?: { label: string; href?: string; onClick?: () => void };
  /** Short reassurances under the buttons. */
  points?: string[];
  /** Replaces the default product preview. */
  preview?: React.ReactNode;
}

/** Text on the left, a product preview in a window frame on the right. For apps and tools. */
export function HeroSplit({
  badge = "New · Recurring invoices",
  title = "Invoicing that keeps up with the work.",
  description = "Send an invoice in under a minute, chase late payments automatically and see what is owed at a glance. Built for small studios.",
  primaryAction = { label: "Start free", href: "#" },
  secondaryAction = { label: "Book a walkthrough", href: "#" },
  points = ["No card needed", "Free for 3 clients", "Export any time"],
  preview,
}: HeroSplitProps) {
  return (
    <BlockShell as="header" spacing="lg" width="wide">
      <div className="grid items-center gap-14 @5xl:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col gap-7">
          {badge && (
            <Badge tone="yellow" className="self-start">
              {badge}
            </Badge>
          )}
          <h1 className="font-serif text-5xl leading-[1] tracking-[-0.04em] text-fg @xl:text-6xl @6xl:text-7xl">{title}</h1>
          <p className="max-w-lg text-[17px] leading-relaxed text-fg-muted">{description}</p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href={primaryAction.href} onClick={primaryAction.onClick}>
                {primaryAction.label} <ArrowRight weight="bold" />
              </a>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <a href={secondaryAction.href} onClick={secondaryAction.onClick}>
                {secondaryAction.label}
              </a>
            </Button>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-fg-muted">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <CheckCircle weight="fill" className="size-3.5 text-ink-green" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        {preview ?? <DefaultPreview />}
      </div>
    </BlockShell>
  );
}

const rows = [
  ["Kuzey Bakery", "INV-2041", "Sent", "€8,150"],
  ["Halic Architecture", "INV-2040", "Paid", "€12,400"],
  ["Marlow Type Foundry", "INV-2039", "Overdue", "€3,600"],
  ["Fennel & Co.", "INV-2038", "Paid", "€2,275"],
] as const;

const tone = { Sent: "blue", Paid: "green", Overdue: "red" } as const;

function DefaultPreview() {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-overlay">
        <div className="flex h-9 items-center gap-1.5 border-b border-line px-3.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="mx-auto font-mono text-[11px] text-fg-subtle">app.ledger.studio/invoices</span>
        </div>
        <div className="grid grid-cols-3 divide-x divide-line border-b border-line">
          {[
            ["Outstanding", "€11,750"],
            ["Paid · Oct", "€14,675"],
            ["Overdue", "€3,600"],
          ].map(([l, v]) => (
            <div key={l} className="flex flex-col gap-1 p-4 @xl:p-5">
              <span className="text-[11px] text-fg-muted">{l}</span>
              <span className="font-serif text-2xl tracking-[-0.02em] text-fg @xl:text-3xl">{v}</span>
            </div>
          ))}
        </div>
        <ul className="divide-y divide-line text-sm">
          {rows.map(([client, id, status, amount]) => (
            <li key={id} className="flex items-center gap-3 px-4 py-3 @xl:px-5">
              <span className="w-20 shrink-0 font-mono text-[11px] text-fg-subtle">{id}</span>
              <span className="min-w-0 flex-1 truncate text-fg">{client}</span>
              <Badge tone={tone[status]} dot className="hidden @md:inline-flex">
                {status}
              </Badge>
              <span className="w-16 text-right font-mono tabular-nums text-fg">{amount}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="absolute -bottom-5 -left-3 hidden w-60 rounded-lg border border-line bg-surface p-4 shadow-overlay @3xl:block">
        <div className="flex items-center gap-2 text-[13px] font-medium text-fg">
          <CheckCircle weight="fill" className="size-4 text-ink-green" /> Payment received
        </div>
        <p className="mt-1 text-xs text-fg-muted">Halic Architecture paid INV-2040 by bank transfer.</p>
      </div>
    </div>
  );
}
