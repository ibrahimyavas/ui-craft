/*
 * Named motion presets. One vocabulary for CSS, WAAPI and the Motion library.
 * No dependencies: the objects below are plain data that Motion accepts as `transition`.
 *
 *   import { SPRING, EASE, DUR, stagger } from "@/lib/motion";
 *   <motion.div transition={SPRING.snappy} />                         // Motion
 *   style={{ transition: `transform ${DUR.enter}ms ${EASE.out}` }}     // CSS
 *   el.animate(frames, { duration: DUR.enter, easing: EASE.out })      // WAAPI
 *
 * Rules: enter = ease-out, move on screen = ease-in-out, constant = linear, never ease-in on UI.
 * Exits are shorter than entries. UI stays under 300ms; modals/drawers/toasts up to 500ms;
 * marketing heroes may run longer (see DUR.hero).
 */

/** Cubic-bezier strings for CSS / WAAPI. */
export const EASE = {
  /** Entering / leaving. Strong ease-out. */
  out: "cubic-bezier(0.23, 1, 0.32, 1)",
  /** Moving something already on screen. */
  inOut: "cubic-bezier(0.77, 0, 0.175, 1)",
  /** Sheets and drawers. */
  drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
  /** The kit's existing curve (tokens.css --ease-out-expo). */
  expo: "cubic-bezier(0.16, 1, 0.3, 1)",
  /** Hover and colour changes. */
  hover: "ease",
  /** Marquees, progress, constant loops. */
  linear: "linear",
} as const;

/** Same curves as arrays, for Motion's `ease`. */
export const EASE_ARRAY = {
  out: [0.23, 1, 0.32, 1],
  inOut: [0.77, 0, 0.175, 1],
  drawer: [0.32, 0.72, 0, 1],
  expo: [0.16, 1, 0.3, 1],
} as const;

/** Durations in milliseconds. */
export const DUR = {
  press: 140,
  tooltip: 150,
  menu: 200,
  enter: 240,
  exit: 160,
  modal: 300,
  drawer: 420,
  /** One hero element's entrance. */
  heroItem: 600,
  /** Whole hero sequence budget; the LCP headline must be visible well before this. */
  hero: 1200,
  /** Page / route transition. */
  page: 320,
} as const;

/** Spring presets (Motion `transition`). No visible overshoot in UI: bounce 0, a hint (0.08) only for hero elements. */
export const SPRING = {
  /** Buttons, toggles, small UI that must feel immediate. */
  snappy: { type: "spring", duration: 0.3, bounce: 0 },
  /** Panels, cards, layout changes. */
  smooth: { type: "spring", duration: 0.5, bounce: 0 },
  /** Hero elements, marketing, "alive" decoration. */
  gentle: { type: "spring", duration: 0.8, bounce: 0.08 },
  /** Drag release, sheets that follow the finger. */
  gesture: { type: "spring", stiffness: 400, damping: 40, mass: 1 },
} as const;

/** Tween presets (Motion `transition`) mirroring DUR + EASE. */
export const TWEEN = {
  enter: { duration: DUR.enter / 1000, ease: EASE_ARRAY.out },
  exit: { duration: DUR.exit / 1000, ease: EASE_ARRAY.out },
  move: { duration: 0.35, ease: EASE_ARRAY.inOut },
  page: { duration: DUR.page / 1000, ease: EASE_ARRAY.out },
  heroItem: { duration: DUR.heroItem / 1000, ease: EASE_ARRAY.out },
} as const;

/** Starting offsets. Never enter from scale(0). */
export const FROM = {
  rise: { opacity: 0, y: 12 },
  riseHero: { opacity: 0, y: 24 },
  pop: { opacity: 0, scale: 0.96 },
  fade: { opacity: 0 },
  /** Crossfade helper: a little blur hides the overlap of two states. */
  blurFade: { opacity: 0, filter: "blur(2px)" },
} as const;

/**
 * Organic stagger: delays shrink as the list grows so the group reads as one gesture.
 * Product UI: step 30-60ms, total under ~300ms. Marketing: step 80-150ms.
 * Returns seconds (Motion). Multiply by 1000 for CSS/WAAPI.
 */
export function stagger(index: number, step = 0.05, max = 0.3, ease = 0.85) {
  let total = 0;
  for (let i = 0; i < index; i++) total += step * Math.pow(ease, i);
  return Math.min(total, max);
}

/** True when the user asked for less motion. Safe on the server. */
export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
}

/**
 * Reduced motion means gentler, not zero: keep opacity, drop movement.
 * Wrap any `initial`/`from` object with it.
 */
export function reduce<T extends Record<string, unknown>>(from: T, reduced = prefersReducedMotion()): Partial<T> {
  if (!reduced) return from;
  const { opacity } = from as { opacity?: unknown };
  return (opacity === undefined ? {} : { opacity }) as Partial<T>;
}
