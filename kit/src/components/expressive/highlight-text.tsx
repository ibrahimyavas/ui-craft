import * as React from "react";
import { cn } from "@/lib/utils";

const tones = {
  violet: { bg: "rgb(124 58 237 / .85)", glow: "rgb(168 85 247 / .45)" },
  cyan: { bg: "rgb(8 145 178 / .85)", glow: "rgb(6 182 212 / .45)" },
  emerald: { bg: "rgb(5 150 105 / .85)", glow: "rgb(16 185 129 / .45)" },
  amber: { bg: "rgb(217 119 6 / .9)", glow: "rgb(245 158 11 / .45)" },
  ink: { bg: "var(--primary)", glow: "transparent" },
};

export interface HighlightTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: keyof typeof tones;
  /** Reveal when scrolled into view (blur and sweep). Otherwise shown right away. */
  reveal?: boolean;
}

/** A word set on a glowing marker that sweeps in from the left. Use inside a headline. */
export function HighlightText({ tone = "violet", reveal = true, className, children, ...props }: HighlightTextProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [on, setOn] = React.useState(!reveal);
  const t = tones[tone];

  React.useEffect(() => {
    if (!reveal || !ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [reveal]);

  return (
    <span ref={ref} className={cn("relative inline-block px-[0.18em] text-white", className)} {...props}>
      <span
        aria-hidden
        className="absolute inset-0 -z-0 origin-left rounded-[0.18em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
        style={{ background: t.bg, boxShadow: `0 6px 24px -4px ${t.glow}`, transform: on ? "scaleX(1)" : "scaleX(0)" }}
      />
      <span
        className="relative transition-[filter,opacity] delay-150 duration-700 motion-reduce:transition-none"
        style={{ filter: on ? "blur(0)" : "blur(6px)", opacity: on ? 1 : 0.3, color: tone === "ink" ? "var(--primary-fg)" : undefined }}
      >
        {children}
      </span>
    </span>
  );
}
