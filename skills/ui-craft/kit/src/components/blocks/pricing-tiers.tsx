import * as React from "react";
import { Check } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { BlockShell, SectionHeading } from "./block-shell";

export interface Plan {
  name: string;
  description: string;
  /** Per month. Yearly billing applies `yearlyDiscount`. null = "Talk to us". */
  price: number | null;
  features: string[];
  cta: string;
  highlighted?: boolean;
  note?: string;
}

export interface PricingTiersProps {
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  plans?: Plan[];
  currency?: string;
  /** 0.2 = 20% off when billed yearly. */
  yearlyDiscount?: number;
  onSelect?: (plan: Plan, billing: "monthly" | "yearly") => void;
}

export function PricingTiers({
  eyebrow = "Pricing",
  title = "Pay for the clients you have.",
  description = "Every plan includes unlimited invoices and reminders. Change or cancel whenever you like.",
  plans = [
    {
      name: "Solo",
      description: "For freelancers starting out.",
      price: 0,
      features: ["3 active clients", "Invoices and reminders", "PDF export"],
      cta: "Start free",
    },
    {
      name: "Studio",
      description: "For small teams with steady work.",
      price: 19,
      features: ["Unlimited clients", "Recurring invoices", "Client portal", "5 team seats", "Multi-currency"],
      cta: "Try Studio for 14 days",
      highlighted: true,
      note: "Most studios pick this",
    },
    {
      name: "Practice",
      description: "For firms with an office manager.",
      price: 49,
      features: ["Everything in Studio", "Unlimited seats", "Approval flows", "Accounting sync", "Priority support"],
      cta: "Choose Practice",
    },
  ],
  currency = "€",
  yearlyDiscount = 0.2,
  onSelect,
}: PricingTiersProps) {
  const [billing, setBilling] = React.useState<"monthly" | "yearly">("yearly");

  const priceFor = (p: Plan) =>
    p.price === null ? null : billing === "yearly" ? Math.round(p.price * (1 - yearlyDiscount)) : p.price;

  return (
    <BlockShell>
      <div className="flex flex-col gap-12">
        <div className="flex flex-col items-start justify-between gap-8 @4xl:flex-row @4xl:items-end">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          <div className="flex items-center gap-3">
            <SegmentedControl
              aria-label="Billing period"
              value={billing}
              onValueChange={setBilling}
              options={[
                { value: "monthly", label: "Monthly" },
                { value: "yearly", label: "Yearly" },
              ]}
            />
            {yearlyDiscount > 0 && (
              <Badge tone="green">Save {Math.round(yearlyDiscount * 100)}%</Badge>
            )}
          </div>
        </div>

        <div className={cn("grid gap-4", plans.length >= 3 ? "@4xl:grid-cols-3" : "@3xl:grid-cols-2")}>
          {plans.map((p) => {
            const price = priceFor(p);
            return (
              <div
                key={p.name}
                className={cn(
                  "relative flex flex-col gap-7 rounded-xl border bg-surface p-7 @3xl:p-8",
                  p.highlighted ? "border-fg" : "border-line",
                )}
              >
                {p.note && (
                  <span className="absolute -top-2.5 left-7 rounded-full bg-primary px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.05em] text-primary-fg">
                    {p.note}
                  </span>
                )}
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[15px] font-semibold text-fg">{p.name}</h3>
                  <p className="text-sm text-fg-muted">{p.description}</p>
                </div>
                <div className="flex items-baseline gap-1.5">
                  {price === null ? (
                    <span className="font-serif text-5xl tracking-[-0.03em] text-fg">Let's talk</span>
                  ) : (
                    <>
                      <span className="font-serif text-6xl leading-none tracking-[-0.04em] text-fg tabular-nums">
                        {currency}
                        {price}
                      </span>
                      <span className="text-sm text-fg-muted">
                        / month{price > 0 && billing === "yearly" ? ", billed yearly" : ""}
                      </span>
                    </>
                  )}
                </div>
                <Button variant={p.highlighted ? "primary" : "secondary"} size="lg" onClick={() => onSelect?.(p, billing)}>
                  {p.cta}
                </Button>
                <ul className="flex flex-col gap-3 border-t border-line pt-6 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-fg-body">
                      <Check weight="bold" className="mt-0.5 size-3.5 shrink-0 text-fg" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </BlockShell>
  );
}
