import * as React from "react";

export interface CanvasFrame {
  ctx: CanvasRenderingContext2D;
  /** Canvas size in its own pixels (after `scale`). */
  width: number;
  height: number;
  /** Seconds since start, multiplied by `speed`. */
  time: number;
  /** Pointer position in canvas pixels, or null when outside. */
  pointer: { x: number; y: number } | null;
}

export interface CanvasLoopOptions {
  /** Canvas pixels per CSS pixel. 1 = sharp, 0.5 = chunky (and 4x cheaper). */
  scale?: number;
  speed?: number;
  /** Track the pointer over the canvas's parent element. */
  interactive?: boolean;
}

/**
 * Runs `draw` every frame for a canvas that fills its parent.
 * Pauses while off-screen or in a background tab, and draws one still frame
 * when the user prefers reduced motion.
 */
export function useCanvasLoop(draw: (frame: CanvasFrame) => void, { scale = 1, speed = 1, interactive = true }: CanvasLoopOptions = {}) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const drawRef = React.useRef(draw);
  drawRef.current = draw;

  React.useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pointer: CanvasFrame["pointer"] = null;
    let raf = 0;
    let visible = true;
    let elapsed = 0;
    let last = performance.now();

    const resize = () => {
      const w = Math.max(1, Math.floor(parent.clientWidth * scale));
      const h = Math.max(1, Math.floor(parent.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const frame = (now: number) => {
      elapsed += ((now - last) / 1000) * speed;
      last = now;
      resize();
      drawRef.current({ ctx, width: canvas.width, height: canvas.height, time: elapsed, pointer });
      if (!reduced && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) frame(performance.now());
    });
    ro.observe(parent);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduced) start();
    });
    io.observe(canvas);

    const onVisibility = () => !document.hidden && visible && !reduced && start();
    document.addEventListener("visibilitychange", onVisibility);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: ((e.clientX - r.left) / r.width) * canvas.width, y: ((e.clientY - r.top) / r.height) * canvas.height };
    };
    const onLeave = () => (pointer = null);
    if (interactive) {
      parent.addEventListener("pointermove", onMove);
      parent.addEventListener("pointerleave", onLeave);
    }

    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, [scale, speed, interactive]);

  return ref;
}
