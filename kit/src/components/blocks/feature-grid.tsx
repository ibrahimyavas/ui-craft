import * as React from "react";
import { ArrowsClockwise, BellRinging, CurrencyEur, FileText, Lock, UsersThree } from "@phosphor-icons/react";
import { BlockShell, SectionHeading } from "./block-shell";

export interface Feature {
  icon?: React.ReactNode;
  title: string;
  description: string;
}

export interface FeatureGridProps {
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  features?: Feature[];
}

/** Features in a hairline grid: no cards, just dividers. */
export function FeatureGrid({
  eyebrow = "What's included",
  title = "Everything between the quote and the payment.",
  description = "Six things we kept doing by hand, so we built them properly.",
  features = [
    { icon: <FileText weight="bold" />, title: "Invoices in a minute", description: "Start from a past invoice or a template. Line items, tax and currency fill in for you." },
    { icon: <BellRinging weight="bold" />, title: "Polite reminders", description: "Automatic nudges before and after the due date, written like a person would write them." },
    { icon: <ArrowsClockwise weight="bold" />, title: "Recurring billing", description: "Retainers go out on the same day every month. Pause or change them any time." },
    { icon: <CurrencyEur weight="bold" />, title: "Any currency", description: "Invoice in the client's currency. Reports convert at the rate on the day of payment." },
    { icon: <UsersThree weight="bold" />, title: "Client portal", description: "One link where clients see open invoices, past payments and the files you shared." },
    { icon: <Lock weight="bold" />, title: "Your data, exportable", description: "CSV and PDF export of everything, any time. No lock-in, no support ticket needed." },
  ],
}: FeatureGridProps) {
  return (
    <BlockShell>
      <div className="flex flex-col gap-14">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="grid overflow-hidden rounded-xl border border-line @2xl:grid-cols-2 @4xl:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="-mb-px -mr-px flex flex-col gap-3 border-b border-r border-line bg-surface p-7 @3xl:p-8"
            >
              {f.icon && (
                <span className="mb-2 grid size-9 place-items-center rounded-lg border border-line bg-canvas-subtle text-fg [&_svg]:size-4">
                  {f.icon}
                </span>
              )}
              <h3 className="text-[15px] font-semibold text-fg">{f.title}</h3>
              <p className="text-sm leading-relaxed text-fg-muted">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </BlockShell>
  );
}
