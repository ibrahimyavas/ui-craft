import * as React from "react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { SegmentedControl } from "@/components/ui/segmented-control";

export interface ActivityEvent {
  id: string;
  actor: string;
  /** e.g. "paid", "commented on". */
  action: string;
  target: string;
  /** ISO timestamp. */
  at: string;
  kind?: string;
  /** Extra line, e.g. a comment excerpt or an amount. */
  detail?: React.ReactNode;
}

export interface ActivityFeedProps {
  events: ActivityEvent[];
  /** Filter options derived from `kind`. Omit to hide the filter. */
  kinds?: { value: string; label: string }[];
  locale?: string;
  className?: string;
}

function relative(iso: string, locale?: string) {
  const diff = (new Date(iso).getTime() - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const abs = Math.abs(diff);
  if (abs < 60) return rtf.format(Math.round(diff), "second");
  if (abs < 3600) return rtf.format(Math.round(diff / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(diff / 3600), "hour");
  return rtf.format(Math.round(diff / 86400), "day");
}

function dayKey(iso: string) {
  const d = new Date(iso);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** Recent events grouped by day, with an optional kind filter. */
export function ActivityFeed({ events, kinds, locale, className }: ActivityFeedProps) {
  const [kind, setKind] = React.useState("all");
  const shown = events.filter((e) => kind === "all" || e.kind === kind).sort((a, b) => b.at.localeCompare(a.at));

  const groups = new Map<number, ActivityEvent[]>();
  for (const e of shown) {
    const k = dayKey(e.at);
    groups.set(k, [...(groups.get(k) ?? []), e]);
  }
  const dayFmt = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long" });
  const today = dayKey(new Date().toISOString());

  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {kinds && (
        <SegmentedControl
          aria-label="Filter activity"
          size="sm"
          value={kind}
          onValueChange={setKind}
          options={[{ value: "all", label: "All" }, ...kinds]}
          className="self-start"
        />
      )}
      {shown.length === 0 && <p className="py-8 text-center text-sm text-fg-muted">No activity of this kind yet.</p>}
      {[...groups.entries()].map(([day, list]) => (
        <section key={day} className="flex flex-col gap-1">
          <h4 className="pb-2 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
            {day === today ? "Today" : day === today - 86400000 ? "Yesterday" : dayFmt.format(new Date(day))}
          </h4>
          <ol className="flex flex-col">
            {list.map((e) => (
              <li key={e.id} className="flex gap-3 border-t border-line py-3 first:border-t-0 first:pt-0">
                <Avatar name={e.actor} size="sm" />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="text-sm leading-snug text-fg-body">
                    <span className="font-medium text-fg">{e.actor}</span> {e.action} <span className="text-fg">{e.target}</span>
                  </p>
                  {e.detail && <div className="text-[13px] text-fg-muted">{e.detail}</div>}
                </div>
                <time dateTime={e.at} className="shrink-0 font-mono text-[11px] text-fg-subtle">
                  {relative(e.at, locale)}
                </time>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
