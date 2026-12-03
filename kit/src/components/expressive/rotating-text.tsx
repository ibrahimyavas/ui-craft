import * as React from "react";
import { cn } from "@/lib/utils";
import "./expressive.css";

export interface RotatingTextProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  words: string[];
  /** Milliseconds each word stays. */
  interval?: number;
  /** Delay between letters, in ms. */
  stagger?: number;
  /** Which letter moves first. */
  from?: "first" | "last" | "center";
  /** Classes for the word box, e.g. a highlight pill. */
  wordClassName?: string;
}

/**
 * Cycles through words letter by letter, like a split-flap board.
 * Screen readers hear each new word once; reduced motion swaps words without movement.
 */
export function RotatingText({ words, interval = 2400, stagger = 28, from = "first", wordClassName, className, ...props }: RotatingTextProps) {
  const [index, setIndex] = React.useState(0);
  const [phase, setPhase] = React.useState<"in" | "out">("in");
  const reduced = React.useRef(false);

  React.useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const word = words[index % words.length];
  const letters = [...word];
  const outMs = reduced.current ? 0 : 300 + letters.length * stagger;

  React.useEffect(() => {
    if (words.length < 2) return;
    const hold = window.setTimeout(() => setPhase("out"), interval);
    return () => window.clearTimeout(hold);
  }, [index, interval, words.length]);

  React.useEffect(() => {
    if (phase !== "out") return;
    const t = window.setTimeout(() => {
      setIndex((i) => (i + 1) % words.length);
      setPhase("in");
    }, outMs);
    return () => window.clearTimeout(t);
  }, [phase, outMs, words.length]);

  const order = (i: number) => {
    const n = letters.length;
    if (from === "last") return n - 1 - i;
    if (from === "center") return Math.abs(i - (n - 1) / 2);
    return i;
  };

  return (
    <span className={cn("inline-flex", className)} {...props}>
      <span className="sr-only" aria-live="polite">
        {word}
      </span>
      <span aria-hidden key={index} className={cn("inline-flex overflow-hidden", wordClassName)}>
        {letters.map((ch, i) => (
          <span
            key={i}
            className="inline-block whitespace-pre transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={
              phase === "in"
                ? { animation: `xp-letter-in 450ms cubic-bezier(0.16,1,0.3,1) ${order(i) * stagger}ms both` }
                : {
                    transitionDelay: `${order(i) * stagger}ms`,
                    transform: reduced.current ? undefined : "translateY(-110%)",
                    opacity: 0,
                  }
            }
          >
            {ch}
          </span>
        ))}
      </span>
    </span>
  );
}
