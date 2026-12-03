import * as React from "react";
import { Check, Minus } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { BlockShell, SectionHeading } from "./block-shell";

/** true = included, false = not included, string = a specific value. */
export type Cell = boolean | string;

export interface ComparisonGroup {
  title: string;
  rows: { feature: string; hint?: string; values: Cell[] }[];
}

export interface PricingComparisonProps {
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
  plans?: string[];
  /** Index of the plan column to emphasize. */
  highlight?: number;
  groups?: ComparisonGroup[];
}

/** Full feature matrix. Scrolls sideways in narrow containers with the feature column pinned. */
export function PricingComparison({
  eyebrow = "Compare plans",
  title = "Every detail, side by side.",
  plans = ["Solo", "Studio", "Practice"],
  highlight = 1,
  groups = [
    {
      title: "Billing",
      rows: [
        { feature: "Active clients", values: ["3", "Unlimited", "Unlimited"] },
        { feature: "Recurring invoices", values: [false, true, true] },
        { feature: "Currencies", values: ["1", "All", "All"] },
        { feature: "Payment links", hint: "Card and bank transfer", values: [true, true, true] },
      ],
    },
    {
      title: "Team",
      rows: [
        { feature: "Seats", values: ["1", "5", "Unlimited"] },
        { feature: "Approval flows", values: [false, false, true] },
        { feature: "Roles and permissions", values: [false, "Basic", "Custom"] },
      ],
    },
    {
      title: "Support",
      rows: [
        { feature: "Help center and email", values: [true, true, true] },
        { feature: "Response time", values: ["3 days", "1 day", "4 hours"] },
        { feature: "Onboarding call", values: [false, false, true] },
      ],
    },
  ],
}: PricingComparisonProps) {
  return (
    <BlockShell>
      <div className="flex flex-col gap-12">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="overflow-x-auto [scrollbar-width:thin]">
          <table className="w-full min-w-[36rem] border-collapse text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 w-[40%] bg-canvas py-4 text-left font-normal">
                  <span className="sr-only">Feature</span>
                </th>
                {plans.map((p, i) => (
                  <th
                    key={p}
                    scope="col"
                    className={cn(
                      "px-3 py-4 text-left text-[15px] font-semibold text-fg",
                      i === highlight && "rounded-t-lg bg-surface",
                    )}
                  >
                    {p}
                  </th>
                ))}
              </tr>
            </thead>
            {groups.map((g) => (
              <tbody key={g.title}>
                <tr>
                  <th
                    colSpan={plans.length + 1}
                    scope="colgroup"
                    className="sticky left-0 bg-canvas pb-2 pt-8 text-left font-mono text-[11px] font-normal uppercase tracking-[0.08em] text-fg-subtle"
                  >
                    {g.title}
                  </th>
                </tr>
                {g.rows.map((r) => (
                  <tr key={r.feature} className="border-t border-line">
                    <th scope="row" className="sticky left-0 z-10 bg-canvas py-3.5 pr-4 text-left font-normal">
                      <span className="text-fg">{r.feature}</span>
                      {r.hint && <span className="block text-xs text-fg-muted">{r.hint}</span>}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={i} className={cn("px-3 py-3.5", i === highlight && "bg-surface")}>
                        {v === true ? (
                          <Check weight="bold" className="size-4 text-fg" aria-label="Included" />
                        ) : v === false ? (
                          <Minus weight="bold" className="size-4 text-fg-subtle" aria-label="Not included" />
                        ) : (
                          <span className="text-fg-body">{v}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </BlockShell>
  );
}
