import * as React from "react";
import { cn } from "@/lib/utils";
import "./expressive.css";

export interface StaggeredTextProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  text: string;
  /** Animate each word or each letter. */
  by?: "words" | "letters";
  /** Seconds between pieces. */
  delay?: number;
  /** Seconds per piece. */
  duration?: number;
  /** Starting blur in pixels. */
  blur?: number;
  /** Start when scrolled into view instead of on mount. */
  onView?: boolean;
  as?: React.ElementType;
}

/** Text that sharpens into place piece by piece. The full string stays readable to screen readers. */
export function StaggeredText({ text, by = "words", delay = 0.06, duration = 0.7, blur = 10, onView = true, as: Comp = "p", className, ...props }: StaggeredTextProps) {
  const ref = React.useRef<HTMLElement>(null);
  const [play, setPlay] = React.useState(!onView);

  React.useEffect(() => {
    if (!onView || !ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [onView]);

  const words = text.split(" ");
  let n = 0;

  return (
    <Comp ref={ref} aria-label={text} className={cn(className)} {...props}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {(by === "letters" ? [...w] : [w]).map((piece, pi) => {
            const i = n++;
            return (
              <span
                key={pi}
                className="inline-block"
                style={{
                  opacity: play ? undefined : 0,
                  animation: play ? `xp-blur-in ${duration}s cubic-bezier(0.16,1,0.3,1) ${i * delay}s both` : undefined,
                  ["--xp-blur" as string]: `${blur}px`,
                }}
              >
                {piece}
              </span>
            );
          })}
          {wi < words.length - 1 && " "}
        </span>
      ))}
    </Comp>
  );
}
