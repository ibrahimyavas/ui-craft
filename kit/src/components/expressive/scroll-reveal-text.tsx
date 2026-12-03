import * as React from "react";
import { cn } from "@/lib/utils";

export interface ScrollRevealTextProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  text: string;
  /** Opacity of words not yet reached. */
  dim?: number;
  /** Blur of words not yet reached, in pixels. 0 disables. */
  blur?: number;
  as?: React.ElementType;
}

/**
 * Words light up one after another as the paragraph scrolls through the viewport.
 * Styles are written straight to the DOM on scroll, so React never re-renders.
 */
export function ScrollRevealText({ text, dim = 0.15, blur = 4, as: Comp = "p", className, ...props }: ScrollRevealTextProps) {
  const ref = React.useRef<HTMLElement>(null);
  const words = text.split(/\s+/);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-w]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => ((s.style.opacity = "1"), (s.style.filter = "none")));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top enters the bottom 15% of the screen, 1 when the bottom reaches 40%.
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.45)));
      const lit = p * spans.length;
      spans.forEach((s, i) => {
        const k = Math.min(1, Math.max(0, lit - i));
        s.style.opacity = String(dim + (1 - dim) * k);
        s.style.filter = blur ? `blur(${(1 - k) * blur}px)` : "";
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [dim, blur, text]);

  return (
    <Comp ref={ref} aria-label={text} className={cn(className)} {...props}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span data-w aria-hidden className="inline-block transition-[opacity,filter] duration-150" style={{ opacity: dim }}>
            {w}
          </span>
          {i < words.length - 1 && " "}
        </React.Fragment>
      ))}
    </Comp>
  );
}
