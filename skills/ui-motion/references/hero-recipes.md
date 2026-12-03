# Hero recipes

Four kinds. Pick one per page (they can be combined only as lead + decoration: e.g. text choreography over a texture background). Each recipe: what it is, choreography, kit starting points, code skeleton, rules.

Before coding, write the choreography table into the plan:

| Element | Role | Starts (ms) | Duration | From | Preset |
|---|---|---|---|---|---|
| Headline words | Lead | 0 | 600 | y 100% (clipped) | EASE.out |
| Subtitle | Support | 240 | 500 | rise | EASE.out |
| CTA row | Support | 360 | 400 | rise | EASE.out |
| Background | Decoration | 0 | 900 | fade | linear |

Global hero rules: the headline (usually the LCP element) is painted by 150ms; the full sequence ends by `DUR.hero` (1.2s); nothing in the hero blocks clicking; reduced motion shows the final frame.

---

## 1. Text choreography

Headline enters word by word (or line by line) from behind a mask, then subtitle, CTA and media follow.

Ready in the kit: **`expressive/text/split-headline`** (exports `SplitHeadline` and `HeroRise`, CSS in `expressive/hero-motion.css`). Other starting points: `expressive/staggered-text` (blur-in, on view), `blocks/heroes/editorial-manifesto-header`, `blocks/heroes/foreword-invite-hero`.

It uses **CSS keyframes** on purpose: the entrance runs during page load and must not wait for hydration.

```tsx
import { SplitHeadline, HeroRise } from "@/components/expressive/text/split-headline";

<section className="mx-auto max-w-5xl px-4 py-32">
  <SplitHeadline text="Tasarımı bir kere kur, her yerde kullan" step={70} />
  <HeroRise delay={420} className="mt-6 max-w-[56ch] text-lg text-fg-muted">Alt metin…</HeroRise>
  <HeroRise delay={540} className="mt-8 flex gap-3"><Button>Başla</Button><Button variant="ghost">Demo</Button></HeroRise>
</section>
```

Timing rule of thumb: first support starts when the headline's last word starts (`startAt + (words − 1) × step`). Words are only translated (never opacity 0), so the text is in layout from the first paint and the accessible name is the full sentence.

Rules: ≤ 10 words animate individually; longer headlines go line by line. Turkish: split on spaces only, never inside words.

---

## 2. Gradient / texture background

The user's 20 gradients each come with a texture (hatching, halftone, grain, dither, scanlines...). The gradient is `var(--gradient-<slug>)` from `palette-to-theme.mjs`; textures are in `textures.md`.

Ready in the kit: **`expressive/backgrounds/gradient-texture-background`** (`GradientTextureBackground`, `TEXTURES`, `TextureName`). Other starting points: `expressive/backgrounds/*`, `expressive/aurora-background`, `expressive/mesh-gradient`, `expressive/text/halftone-reveal`, `blocks/heroes/motion-like-water-hero`.

```tsx
import { GradientTextureBackground } from "@/components/expressive/backgrounds/gradient-texture-background";
import { SplitHeadline, HeroRise } from "@/components/expressive/text/split-headline";

<GradientTextureBackground gradient="var(--gradient-kyoto-dusk)" texture="digits" className="min-h-[80vh]">
  {/* kyoto-dusk runs dark (top) → light orange (bottom): keep white copy on the dark end */}
  <div className="mx-auto flex max-w-5xl flex-col justify-start px-4 pb-40 pt-28">
    <SplitHeadline text="Akşamın renkleri" className="text-white" />
    <HeroRise delay={300} className="mt-6 text-white/80">…</HeroRise>
  </div>
</GradientTextureBackground>
```

Pass `gradient` (a generated `--gradient-<slug>` var) or `stops` (5 hex). The texture layer is oversized and drifts with `transform` (composited), never `background-position`; grain textures jitter in 4 steps instead. It pauses off-screen (`data-paused`) and stops under reduced motion. All 20 textures: `textures.md`. Text on top must pass contrast (4.5:1 body, 3:1 large headline) against the **lightest** part of the gradient behind it, not the average. Check where each line actually lands (the subtitle often sits in the light middle band): put copy over the dark end, reverse the gradient angle, or add a `bg-canvas/70 backdrop-blur` panel. Verify with a screenshot, not by reasoning.

---

## 3. Image / media

Photo slider with a slow scale-in (Ken Burns), masked video heading, or light parallax.

Kit starting points: `blocks/heroes/dynamic-photo-slider-hero`, `blocks/heroes/curated-gallery-hero`, `expressive/text/media-masked-heading`, `blocks/heroes/explore-the-unknown-hero` (all tagged `demo-images`: pass the project's own images).

Crossfading slider with Motion:

```tsx
import { AnimatePresence, motion } from "motion/react";
import { TWEEN } from "@/lib/motion";

<div className="relative aspect-[16/9] overflow-hidden">
  <AnimatePresence initial={false}>
    <motion.img
      key={slide.src}
      src={slide.src}
      alt={slide.alt}
      className="absolute inset-0 size-full object-cover"
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1, transition: { opacity: TWEEN.enter, scale: { duration: 6, ease: "linear" } } }}
      exit={{ opacity: 0, transition: TWEEN.exit }}
    />
  </AnimatePresence>
</div>
```

Parallax (İfadeli intensity only, marketing pages only; scroll-linked, keep it ≤ 15% of the element height):

```tsx
import { motion, useScroll, useTransform } from "motion/react";

const ref = React.useRef<HTMLDivElement>(null);
const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
<div ref={ref} className="relative h-[80vh] overflow-hidden"><motion.img style={{ y }} className="absolute inset-0 h-[115%] w-full object-cover" /></div>
```

Rules: the first image has explicit `width`/`height` or an aspect-ratio box and `fetchpriority="high"`; autoplay pauses on hover/focus and off-screen; video is muted, `playsInline`, has a poster, and stops under reduced motion.

---

## 4. Product / interface demo

A miniature of the real product plays a short story inside the hero: a command palette gets typed into, a KPI ticks up, a row moves to "Done".

Kit starting points: `blocks/heroes/command-palette-hero`, `blocks/heroes/realtime-inference-hero`, `dashboard/charts/kpi-stat-card`, `dashboard/kanban/*`, `ui/command`.

Drive it from a timeline, not from scattered timeouts:

```tsx
const STEPS = [
  { at: 400, apply: (s: DemoState) => ({ ...s, query: "inv" }) },
  { at: 900, apply: (s: DemoState) => ({ ...s, query: "invoice" }) },
  { at: 1400, apply: (s: DemoState) => ({ ...s, selected: 1 }) },
  { at: 2200, apply: (s: DemoState) => ({ ...s, done: true }) },
];

function useDemoTimeline(initial: DemoState, ref: React.RefObject<HTMLElement | null>, loopEvery = 6000) {
  const [state, setState] = React.useState(initial);
  React.useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setState(STEPS.reduce((s, step) => step.apply(s), initial)); return; } // final frame
    let timers: number[] = [];
    let visible = true;
    const run = () => {
      setState(initial);
      timers = STEPS.map((step) => window.setTimeout(() => setState((s) => step.apply(s)), step.at));
      timers.push(window.setTimeout(() => visible && run(), loopEvery));
    };
    const io = new IntersectionObserver(([e]) => {
      const was = visible; visible = e.isIntersecting;
      if (visible && !was) run(); if (!visible) timers.forEach(clearTimeout);
    });
    if (ref.current) io.observe(ref.current);
    run();
    return () => { timers.forEach(clearTimeout); io.disconnect(); };
  }, []);
  return state;
}
```

Rules: the demo uses real kit components and the project's tokens so it looks like the product; first loop starts ≤ 400ms after load, replays every ~6s, stops while the user hovers or interacts with it; it is `aria-hidden` with a one-sentence text description next to it for screen readers.
