import * as React from "react";
import { BlockShell } from "./block-shell";

export interface StatsBandProps {
  title?: React.ReactNode;
  stats?: { value: string; label: string; note?: string }[];
}

/** A row of large serif figures between hairlines. */
export function StatsBand({
  title = "Two years in, by the numbers",
  stats = [
    { value: "4,200", label: "studios", note: "in 31 countries" },
    { value: "€86M", label: "invoiced", note: "since launch" },
    { value: "9 days", label: "faster payment", note: "median, with reminders on" },
    { value: "99.98%", label: "uptime", note: "last 12 months" },
  ],
}: StatsBandProps) {
  return (
    <BlockShell spacing="md" tone="subtle">
      <div className="flex flex-col gap-10">
        {title && <h2 className="text-sm font-medium text-fg-muted">{title}</h2>}
        <dl className="grid grid-cols-1 gap-y-8 @xl:grid-cols-2 @4xl:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-2 border-l border-line pl-5">
              <dd className="font-serif text-5xl leading-none tracking-[-0.04em] text-fg tabular-nums">{s.value}</dd>
              <dt className="text-sm text-fg">{s.label}</dt>
              {s.note && <span className="font-mono text-[11px] text-fg-subtle">{s.note}</span>}
            </div>
          ))}
        </dl>
      </div>
    </BlockShell>
  );
}
