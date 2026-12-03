import * as React from "react";
import { cn } from "@/lib/utils";
import "./expressive.css";

/* Full-panel loading states with personality. Each announces its status to screen readers. */

export interface TerminalLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Lines printed one after another. */
  lines?: string[];
  /** Milliseconds between lines. */
  interval?: number;
}

/** Log lines appear one by one in a dark terminal with a blinking cursor. */
export function TerminalLoader({
  lines = ["Resolving workspace…", "Fetching 48 invoices", "Converting currencies (EUR, TRY, USD)", "Building cash-flow report", "Ready"],
  interval = 650,
  className,
  ...props
}: TerminalLoaderProps) {
  const [shown, setShown] = React.useState(1);
  React.useEffect(() => {
    if (shown >= lines.length) return;
    const t = window.setTimeout(() => setShown((s) => s + 1), interval);
    return () => window.clearTimeout(t);
  }, [shown, lines.length, interval]);

  return (
    <div role="status" className={cn("w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-[#07090f] font-mono text-[13px] text-slate-300 shadow-2xl", className)} {...props}>
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-auto text-[11px] text-slate-500">ledger · sync</span>
      </div>
      <ol className="flex min-h-44 flex-col gap-1.5 p-4">
        {lines.slice(0, shown).map((l, i) => {
          const last = i === shown - 1;
          const done = i < shown - 1 || shown === lines.length;
          return (
            <li key={i} className="flex gap-2">
              <span className={done ? "text-emerald-400" : "text-cyan-400"}>{done ? "✓" : "›"}</span>
              <span className={done ? "text-slate-400" : "text-slate-100"}>{l}</span>
              {last && shown < lines.length && <span aria-hidden className="ml-0.5 inline-block w-2 animate-pulse bg-slate-300" />}
            </li>
          );
        })}
      </ol>
      <span className="sr-only">{shown === lines.length ? lines[lines.length - 1] : "Loading"}</span>
    </div>
  );
}

export interface OrbLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  colors?: [string, string, string];
  size?: number;
}

/** A soft, slowly turning gradient orb with a breathing glow. */
export function OrbLoader({ label = "Loading", colors = ["#6d5dfc", "#ff7eb6", "#22d3ee"], size = 96, className, ...props }: OrbLoaderProps) {
  return (
    <div role="status" className={cn("flex flex-col items-center gap-6", className)} {...props}>
      <div className="relative" style={{ width: size, height: size }}>
        <span aria-hidden className="absolute inset-[-30%] animate-pulse rounded-full opacity-50 blur-2xl" style={{ background: `radial-gradient(circle, ${colors[0]}, transparent 70%)` }} />
        <span
          aria-hidden
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(from 0deg, ${colors[0]}, ${colors[1]}, ${colors[2]}, ${colors[0]})`,
            animation: "xp-spin 3s linear infinite",
            filter: "blur(2px)",
          }}
        />
        <span aria-hidden className="absolute inset-[3px] rounded-full bg-[radial-gradient(circle_at_35%_30%,rgb(255_255_255/.75),transparent_45%)] mix-blend-overlay" />
      </div>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-current opacity-70">{label}</span>
    </div>
  );
}

export interface DotsLoaderProps extends React.HTMLAttributes<HTMLSpanElement> {
  label?: string;
}

/** Three dots in a wave. Inherits the text color, sized by font-size. */
export function DotsLoader({ label = "Loading", className, ...props }: DotsLoaderProps) {
  return (
    <span role="status" className={cn("inline-flex items-end gap-[0.25em]", className)} {...props}>
      {[0, 1, 2].map((i) => (
        <span key={i} aria-hidden className="size-[0.4em] animate-bounce rounded-full bg-current" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
      <span className="sr-only">{label}</span>
    </span>
  );
}
