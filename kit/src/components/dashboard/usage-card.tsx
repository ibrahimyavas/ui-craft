import { Warning } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export interface UsageMetric {
  label: string;
  used: number;
  limit: number;
  /** e.g. "GB", "seats". */
  unit?: string;
}

export interface UsageCardProps {
  plan: string;
  /** e.g. "Renews Nov 1". */
  renews?: string;
  metrics: UsageMetric[];
  onUpgrade?: () => void;
  className?: string;
}

function sentence(labels: string[]) {
  return labels.map((l, i) => (i ? l.toLowerCase() : l)).join(" and ");
}

/** Plan limits as meters. Turns yellow past 80% and red at the limit, always with a text note. */
export function UsageCard({ plan, renews, metrics, onUpgrade, className }: UsageCardProps) {
  const near = metrics.filter((m) => m.used / m.limit >= 0.8);
  return (
    <div className={cn("flex flex-col gap-6 rounded-xl border border-line bg-surface p-6", className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-[13px] text-fg-muted">Current plan</span>
          <span className="font-serif text-3xl leading-none tracking-[-0.02em] text-fg">{plan}</span>
          {renews && <span className="mt-1 font-mono text-[11px] text-fg-subtle">{renews}</span>}
        </div>
        {onUpgrade && (
          <Button size="sm" variant={near.length ? "primary" : "secondary"} onClick={onUpgrade}>
            Upgrade
          </Button>
        )}
      </div>
      <div className="flex flex-col gap-5">
        {metrics.map((m) => {
          const r = m.used / m.limit;
          return (
            <Progress
              key={m.label}
              label={m.label}
              value={m.used}
              max={m.limit}
              tone={r >= 1 ? "red" : r >= 0.8 ? "yellow" : "default"}
              showValue={(v, max) => `${v.toLocaleString()} / ${max.toLocaleString()}${m.unit ? ` ${m.unit}` : ""}`}
            />
          );
        })}
      </div>
      {near.length > 0 && (
        <p className="flex items-start gap-2 border-t border-line pt-4 text-[13px] text-fg-body">
          <Warning weight="fill" className="mt-0.5 size-4 shrink-0 text-ink-yellow" />
          {sentence(near.map((m) => m.label))} {near.length > 1 ? "are" : "is"} close to the limit.
        </p>
      )}
    </div>
  );
}
