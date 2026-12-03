import * as React from "react";
import { cn } from "@/lib/utils";

export function Timeline({ className, ...props }: React.OlHTMLAttributes<HTMLOListElement>) {
  return <ol className={cn("flex flex-col", className)} {...props} />;
}

const dotTone = {
  neutral: "bg-surface text-fg-muted ring-1 ring-line-strong",
  solid: "bg-primary text-primary-fg",
  blue: "bg-tint-blue text-ink-blue",
  green: "bg-tint-green text-ink-green",
  yellow: "bg-tint-yellow text-ink-yellow",
  red: "bg-tint-red text-ink-red",
};

export interface TimelineItemProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, "title"> {
  title: React.ReactNode;
  /** Timestamp or date, shown in mono. */
  time?: React.ReactNode;
  /** Icon inside the marker. Without one, the marker is a small dot. */
  icon?: React.ReactNode;
  tone?: keyof typeof dotTone;
}

export function TimelineItem({ title, time, icon, tone = "neutral", className, children, ...props }: TimelineItemProps) {
  return (
    <li className={cn("group relative flex gap-4 pb-7 last:pb-0", className)} {...props}>
      <span aria-hidden className="absolute bottom-0 left-[13px] top-7 w-px bg-line group-last:hidden" />
      <span
        className={cn(
          "relative z-10 grid size-7 shrink-0 place-items-center rounded-full [&_svg]:size-3.5",
          dotTone[tone],
        )}
      >
        {icon ?? <span className="size-1.5 rounded-full bg-current" />}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1 pt-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
          <span className="text-sm font-medium text-fg">{title}</span>
          {time && <span className="font-mono text-[11px] text-fg-subtle">{time}</span>}
        </div>
        {children && <div className="text-[13px] leading-relaxed text-fg-muted">{children}</div>}
      </div>
    </li>
  );
}
