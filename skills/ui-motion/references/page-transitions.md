# Page / route transitions

Default: the **View Transitions API** (browser snapshots old and new DOM, animates between them off the main thread). Fallback: Motion `AnimatePresence`. Either way: ≤ `DUR.page` (320ms), exits shorter than entries, forward enters from the right, back from the left, nothing under reduced motion except a quick fade.

## 1. Same-document view transitions (SPA)

Copy `kit/src/hooks/use-view-transition.ts` to `src/hooks/`. It wraps the update in `document.startViewTransition` + `flushSync`, sets `html[data-vt="forward|back"]` for direction, and simply runs the update when the API is missing or motion is reduced.

```tsx
const startTransition = useViewTransition();
<button onClick={() => startTransition(() => setView("detail"), { direction: "forward" })}>Aç</button>
```

CSS (put in `src/styles/motion.css`, imported after tokens):

```css
::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 320ms;
  animation-timing-function: cubic-bezier(0.23, 1, 0.32, 1);
}
/* Direction-aware slide + fade */
@keyframes vt-out-left  { to   { opacity: 0; transform: translateX(-24px); } }
@keyframes vt-in-right  { from { opacity: 0; transform: translateX(24px); } }
@keyframes vt-out-right { to   { opacity: 0; transform: translateX(24px); } }
@keyframes vt-in-left   { from { opacity: 0; transform: translateX(-24px); } }
html[data-vt="forward"]::view-transition-old(root) { animation: vt-out-left 200ms cubic-bezier(0.23, 1, 0.32, 1) both; }
html[data-vt="forward"]::view-transition-new(root) { animation: vt-in-right 320ms cubic-bezier(0.23, 1, 0.32, 1) both; }
html[data-vt="back"]::view-transition-old(root)    { animation: vt-out-right 200ms cubic-bezier(0.23, 1, 0.32, 1) both; }
html[data-vt="back"]::view-transition-new(root)    { animation: vt-in-left 320ms cubic-bezier(0.23, 1, 0.32, 1) both; }

/* Keep persistent chrome still while the page changes */
.site-header { view-transition-name: site-header; }
::view-transition-group(site-header) { animation: none; }

@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation-duration: 1ms !important; }
}
```

### Shared element ("card grows into the detail page")

Give the same unique `view-transition-name` to the element on both screens: `style={{ viewTransitionName: \`product-${id}\` }}` on the list card image and on the detail hero image. Names must be unique on the page at any moment; set it only on the clicked card (or only while navigating) when a list contains many. Morph timing: `::view-transition-group(product-42) { animation-duration: 360ms; animation-timing-function: cubic-bezier(0.77, 0, 0.175, 1); }` (moving on screen = ease-in-out).

## 2. Router integrations

- **React Router 7**: `<Link to="/about" viewTransition>` or `navigate("/about", { viewTransition: true })`. For direction, set `document.documentElement.dataset.vt` before navigating (back buttons → `"back"`) and clear it in an effect after the location changes. `useViewTransitionState(to)` tells a link whether it is the one transitioning, which is the clean way to set a shared `viewTransitionName` only on the clicked item.
- **Next.js (App Router)**: view-transition support depends on the Next/React version (experimental flag `viewTransition` in `next.config` plus React's `<ViewTransition>` component). Check the project's installed version and its docs before relying on it. If unavailable, prefer a `template.tsx` entrance animation (enter only) over exit animations, which are unreliable when the old route unmounts immediately.
- **Multi-page sites (Astro, plain HTML)**: cross-document transitions with `@view-transition { navigation: auto; }` in CSS on both pages; the same pseudo-element CSS applies.

## 3. Fallback with Motion (no View Transitions)

```tsx
import { AnimatePresence, motion } from "motion/react";
import { TWEEN, FROM } from "@/lib/motion";

<AnimatePresence mode="wait" initial={false} custom={direction}>
  <motion.main
    key={location.pathname}
    custom={direction}
    variants={{
      enter: (d: 1 | -1) => ({ opacity: 0, x: 24 * d }),
      center: { opacity: 1, x: 0, transition: TWEEN.page },
      exit: (d: 1 | -1) => ({ opacity: 0, x: -24 * d, transition: TWEEN.exit }),
    }}
    initial="enter"
    animate="center"
    exit="exit"
  >
    {outlet}
  </motion.main>
</AnimatePresence>
```

`mode="wait"` adds the exit time to every navigation: keep exits at `DUR.exit`. Pass `direction` through `custom` so the exiting page uses the new direction. Restore scroll to top after the exit completes (`onExitComplete`).

## Rules

- Only transition between pages the user perceives as related (list → detail, step 1 → step 2). Tabs inside one page are enter/exit, not page transitions.
- Never transition on browser back/forward if it fights the browser's own swipe animation on mobile Safari; detect with `navigation.activation` or keep it a plain fade.
- Persistent chrome (header, sidebar) never animates with the page.
- Measure: a page transition must not delay interactivity; if the new page needs data, show its skeleton inside the transition rather than waiting.
