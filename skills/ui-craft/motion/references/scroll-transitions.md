# Scroll transitions

Three tiers. Use the lowest one that does the job; a page gets at most one or two scroll moments beyond plain reveals.

## Tier 1: reveal on enter (kit, no library)

`hooks/use-reveal.ts` + the `[data-reveal]` CSS already in `tokens.css` (fade + 12px rise, 600ms, `--index` × 80ms stagger, shown instantly under reduced motion).

```tsx
import { useReveal } from "@/hooks/use-reveal";

const ref = useReveal<HTMLElement>();
<section ref={ref}>
  <h2 data-reveal>Başlık</h2>
  {items.map((it, i) => <Card key={it.id} data-reveal style={{ "--index": i } as React.CSSProperties} />)}
</section>
```

Rules: reveal sections, not every paragraph. Stagger only the first ~6 items. Never put `data-reveal` on the hero (it is above the fold: use the hero recipes) or on content the user is likely to land on via an anchor link.

## Tier 2: CSS scroll-driven animations (no JS)

For progress bars, subtle parallax and per-section fades in browsers that support `animation-timeline`. Always wrap in `@supports` so other browsers get the static layout.

```css
@supports (animation-timeline: view()) {
  @keyframes section-in { from { opacity: 0; transform: translateY(32px) scale(0.98); } }
  .scroll-in {
    animation: section-in linear both;
    animation-timeline: view();
    animation-range: entry 0% cover 30%;
  }
  @keyframes read-progress { from { transform: scaleX(0); } }
  .read-progress {
    position: fixed; inset: 0 0 auto; height: 2px; background: var(--primary);
    transform-origin: left;
    animation: read-progress linear both;
    animation-timeline: scroll(root);
  }
}
@media (prefers-reduced-motion: reduce) {
  .scroll-in, .read-progress { animation: none; }
}
```

## Tier 3: Motion scroll-linked sequences (İfadeli intensity only)

For sticky storytelling, panels that stack or swap while pinned, scale-on-scroll media. `npm i motion`.

Sticky stacked panels (each panel pins, the next slides over it, the covered one recedes):

```tsx
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

function StackedPanels({ panels }: { panels: { id: string; content: React.ReactNode }[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} style={{ height: `${panels.length * 100}vh` }} className="relative">
      {panels.map((p, i) => (
        <Panel key={p.id} index={i} count={panels.length} progress={scrollYProgress}>{p.content}</Panel>
      ))}
    </div>
  );
}

function Panel({ index, count, progress, children }: { index: number; count: number; progress: MotionValue<number>; children: React.ReactNode }) {
  const start = index / count, end = (index + 1) / count;
  const scale = useTransform(progress, [start, end], [1, index === count - 1 ? 1 : 0.94]);
  const opacity = useTransform(progress, [start, end], [1, index === count - 1 ? 1 : 0.6]);
  return (
    <div className="sticky top-0 flex h-screen items-center justify-center">
      <motion.div style={{ scale, opacity }} className="w-full max-w-5xl rounded-2xl bg-surface p-10 shadow-overlay">{children}</motion.div>
    </div>
  );
}
```

Kit starting points with this flavour: `elements/cards/stacked-section-panels` (search the catalog), `expressive/scroll-reveal-text`, `dashboard/charts/*` for scroll-revealed numbers.

## Rules

- Scroll-linked values only drive `transform`/`opacity` via motion values or `style`; no React state per scroll event.
- Pinned sections need a mobile plan: shorter scroll lengths (≤ 2 screens per panel) or unpinned stacking under 768px.
- Scroll hijacking (custom smooth-scroll libraries, wheel interception) is off by default; only on explicit request, and never on dashboards or forms.
- Anchor links and keyboard (Page Down, Space) must still land on readable content.
- Under reduced motion: no pinning effects, panels render as a normal stack.
