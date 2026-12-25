# Element enter / exit

What the kit already gives you (in `tokens.css`, as Tailwind utilities): `animate-fade-in/out`, `animate-pop-in/out`, `animate-slide-in-right/left`, `animate-slide-out-right/left`, `animate-slide-up`, `animate-scale-in`, `animate-accordion-down/up`, `animate-shimmer`. The kit's Radix-based `ui/dialog`, `ui/dropdown-menu`, `ui/popover`, `ui/tooltip`, `ui/toast`, `ui/accordion` are already wired to them. **Use the kit components before writing any enter/exit code.**

## Choosing

| Situation | Use |
|---|---|
| Radix overlay (dialog, menu, popover, tooltip, sheet) | Kit component as is |
| Element mounts and should ease in, no exit needed | CSS `@starting-style` or `animate-pop-in` |
| Element must animate out before unmounting | Motion `AnimatePresence` |
| List items added/removed/reordered | Motion `layout` + `AnimatePresence mode="popLayout"` |
| Tabs / segmented content swap in place | Crossfade (opacity + 2px blur), no slide |
| Size/position change of the same element | Motion `layout` (or FLIP with WAAPI) |
| Rapid toggles, toasts stacking | CSS transitions (retarget mid-way) |

## Snippets

`@starting-style` entry (no JS):

```css
.panel { transition: opacity 240ms cubic-bezier(0.23,1,0.32,1), transform 240ms cubic-bezier(0.23,1,0.32,1); }
@starting-style { .panel { opacity: 0; transform: translateY(8px) scale(0.98); } }
```

Presence with exit:

```tsx
import { AnimatePresence, motion } from "motion/react";
import { FROM, TWEEN, reduce } from "@/lib/motion";

<AnimatePresence initial={false}>
  {open && (
    <motion.div key="panel" initial={reduce(FROM.pop)} animate={{ opacity: 1, scale: 1, y: 0, transition: TWEEN.enter }} exit={{ opacity: 0, scale: 0.98, transition: TWEEN.exit }} />
  )}
</AnimatePresence>
```

List with layout (removed items leave the flow immediately so siblings close the gap during the exit):

```tsx
<ul>
  <AnimatePresence mode="popLayout" initial={false}>
    {items.map((it) => (
      <motion.li key={it.id} layout transition={SPRING.smooth} initial={FROM.rise} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: TWEEN.exit }} />
    ))}
  </AnimatePresence>
</ul>
```

Tab crossfade:

```tsx
<AnimatePresence mode="wait" initial={false}>
  <motion.div key={tab} initial={FROM.blurFade} animate={{ opacity: 1, filter: "blur(0px)", transition: TWEEN.enter }} exit={{ opacity: 0, filter: "blur(2px)", transition: TWEEN.exit }} />
</AnimatePresence>
```

Wrap the app once: `<MotionConfig reducedMotion="user">`.

## Rules

- Exits mirror entries (a toast that rose from the bottom leaves through the bottom) and are shorter.
- Popovers and menus scale from their trigger; Radix exposes `--radix-*-content-transform-origin`, the kit already uses it.
- Never stagger keyboard-driven or frequent UI (menus opened by shortcut, command palette results).
- Hold-to-confirm: slow linear fill (~2s), snappy release (~200ms ease-out).
- Height animation is acceptable only for accordions/collapsibles; everything else uses transform.
- Test mid-animation retrigger: open/close quickly ten times; nothing may get stuck half-visible.
