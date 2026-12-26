# Micro-interactions

Contents: 1 Practical rules · 2 Ten small animations models forget · 3 Code

For small, frequent UI. In projects on the kit, take curves and durations from `../motion/references/motion-presets.md`.

## 1. Practical rules

1. **Press to .97.** `button:active { scale: .97; }`, 100–150ms.
2. **Never start at `scale(0)`.** Open from about .95 with opacity 0.
3. **Only the first tooltip animates.** While one is open, or within ~300ms of closing, the next appears at once with no delay.
4. **Popovers grow from their trigger.** `transform-origin` points at the button. Radix gives `var(--radix-popover-content-transform-origin)` (same pattern for dropdown and tooltip); centred dialogs keep the centre.
5. **Fast.** 100–250ms for UI, 300ms at most.
6. **Key presses are instant.** A shortcut or arrow key shows its result with no animation.
7. **Frequent actions stay still.** Used a hundred times a day means no animation.
8. **Hover the parent, move the child.** If the element that listens also moves, it slides out from under the pointer and flickers: `.card:hover .icon { translate: 0 -4px; }`.
9. **Bigger tap areas.** Keep a small icon small and extend its target to 44px (`.tap` below). Extended areas must not overlap.
10. **Ease-out to enter and to leave**, and leave faster. `cubic-bezier(.23,1,.32,1)`.
11. **Ease-in-out for things already on screen** that travel: `cubic-bezier(.77,0,.175,1)`.
12. **Custom curves.** The built-in `ease-out` is weak. Try two or three curves on the real element, then save the winner as a variable.
13. **Blur between icons.** While copy turns into a tick, cross-fade with `blur(2px)` and scale .8 for ~150ms, so the eye doesn't see two icons.
14. **Swap in place.** Old and new share one grid cell (`grid-area: 1 / 1`), so nothing jumps.
15. **Move along arcs.** For diagonal travel ease x and y differently (x ease-out, y ease-in-out, on two nested elements) or use `offset-path`. Straight diagonals look mechanical.
16. **Lift while dragging.** Scale 1.03 and a larger, softer shadow in the air, back on drop. Fade the big shadow in on a pseudo-element.
17. **Roll numbers.** Changing digits slide in their columns (`roll` below). For live values someone is reading, only the digits that changed move.
18. **Fix shaking.** Animate `transform` and `opacity`, never `top`, `width` or margin. Text that shimmers while scaling: `will-change: transform` for the duration only.

## 2. Ten small animations models forget

Ask for these by name; they rarely appear on their own.

| Name | Behaviour | Watch out for |
|---|---|---|
| **Toggle squash** | The switch knob stretches while pressed, then slides over | A real checkbox with `role="switch"` |
| **Hold to delete** | Colour fills the button while it is held; letting go cancels | A short press or a screen-reader click opens a normal confirmation |
| **Gliding tab** | One highlight slides to the chosen tab | Instant when changed with arrow keys |
| **Menu from the button** | The menu grows out of its trigger | Focus moves in; Escape returns it |
| **Skeleton handoff** | Placeholder fades out as the content fades in, same place and size | Same dimensions, or it jumps |
| **Button to progress** | The button itself fills as the work advances, then says it's done | Real progress only; keep width and focus |
| **Search unroll** | The magnifier unrolls into a field | Labelled input; stays open while it holds text |
| **Drag tilt** | A dragged card leans with its speed and straightens when it stops | At most 6–8°; `spring` on the angle |
| **Elastic pull** | Past the limit the element resists, then springs back (rubber banding) | `rubber` in `assets/motion.js`; don't replace the browser's own scrolling |
| **Liquid heart** | The heart fills from below with a small wave | `aria-pressed`, and a text or label change too |

## 3. Code

`roll`, `rubber`, `holdToConfirm` and `glide` are in `<plugin>/skills/ui-craft/effects/assets/motion.js`.

```css
/* Larger tap area */
.tap { position: relative; }
.tap::after { content: ""; position: absolute; inset: 50% auto auto 50%; width: max(100%, 44px); height: max(100%, 44px); translate: -50% -50%; }

/* Toggle squash */
.switch { appearance: none; position: relative; width: 48px; height: 28px; margin: 0; border-radius: 99px; background: var(--off, #6b7280); transition: background .2s; }
.switch::before { content: ""; position: absolute; inset: 4px auto 4px 4px; width: 20px; border-radius: 99px; background: #fff; transform-origin: left; transition: translate .25s cubic-bezier(.77,0,.175,1), scale .15s; }
.switch:active::before { scale: 1.3 .9; }
.switch:checked { background: var(--primary, #1d4ed8); }
.switch:checked::before { translate: 20px 0; transform-origin: right; }

/* Hold to delete: <button class="hold">Hold to delete</button>, holdToConfirm(button, onDone, onShortPress) */
.hold { position: relative; isolation: isolate; overflow: hidden; touch-action: manipulation; user-select: none; }
.hold::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--danger-soft, #fecaca); clip-path: inset(0 100% 0 0); transition: clip-path .2s cubic-bezier(.23,1,.32,1); }
.hold.holding::before { clip-path: inset(0); transition: clip-path var(--hold, 1200ms) linear; }

/* Gliding tab: glide(list) keeps --l and --r up to date */
.glide { position: relative; isolation: isolate; display: inline-flex; }
.glide::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--tab, #e5e7eb); clip-path: inset(0 var(--r, 100%) 0 var(--l, 0px) round 8px); }
.glide.ready::before { transition: clip-path .25s cubic-bezier(.77,0,.175,1); }

/* Menu from the button: <button popovertarget="m"> and <div popover id="m" class="menu">. Without anchor support it opens centred. */
@supports (position-area: bottom) { .menu { inset: auto; margin: 6px 0; position-area: bottom span-right; position-try-fallbacks: flip-block, flip-inline; } }
.menu { transform-origin: var(--origin, top left); opacity: 0; scale: .95; transition: opacity .12s, scale .12s cubic-bezier(.23,1,.32,1), display .12s allow-discrete, overlay .12s allow-discrete; }
.menu:popover-open { opacity: 1; scale: 1; transition-duration: .18s; }
@starting-style { .menu:popover-open { opacity: 0; scale: .95; } }

/* Swap in place and skeleton handoff: both layers in one cell */
.swap { display: grid; }
.swap > * { grid-area: 1 / 1; transition: opacity .2s, visibility .2s; }
.swap[aria-busy="true"] > .content, .swap[aria-busy="false"] > .skeleton { opacity: 0; visibility: hidden; }

/* Button to progress: set --p from 0 to 1 */
.fill { position: relative; isolation: isolate; overflow: hidden; }
.fill::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--fill, #bfdbfe); transform: scaleX(var(--p, 0)); transform-origin: left; transition: transform .2s linear; }

/* Search unroll: the visible end of the input is the button. It opens to the left into reserved space, so put it at the right end of a bar. */
.unroll { position: relative; display: inline-block; }
.unroll input { width: 240px; height: 44px; padding: 0 44px 0 16px; border: 0; border-radius: 22px; background: var(--field, #e5e7eb); font-size: 16px; clip-path: inset(0 0 0 calc(100% - 44px) round 22px); transition: clip-path .28s cubic-bezier(.23,1,.32,1); }
.unroll input::placeholder { color: #4b5563; }
.unroll input:focus, .unroll input:not(:placeholder-shown) { clip-path: inset(0 round 22px); }
.unroll:focus-within { outline: 2px solid; outline-offset: 2px; border-radius: 22px; }
.unroll svg { position: absolute; right: 12px; top: 12px; width: 20px; height: 20px; pointer-events: none; }

/* Liquid heart: a wave path inside a heart-shaped clipPath */
.heart .wave { translate: 0 26px; transition: translate .6s cubic-bezier(.23,1,.32,1); }
.heart[aria-pressed="true"] .wave { translate: 0 -2px; }

/* Rolling digits */
.roll { display: inline-flex; font-variant-numeric: tabular-nums; line-height: 1.2; }
.roll .d { display: inline-block; height: 1.2em; overflow: hidden; }
.roll .d > span { display: block; transition: transform .5s cubic-bezier(.23,1,.32,1); }
.roll .d i { display: block; height: 1.2em; font-style: normal; }

@media (prefers-reduced-motion: reduce) {
  .switch::before, .glide.ready::before, .unroll input, .heart .wave, .roll .d > span { transition: none; }
  .menu, .menu:popover-open { scale: 1; }
}
@media (forced-colors: active) { .switch { border: 1px solid; } .switch::before { background: ButtonText; } .glide [aria-selected="true"] { outline: 2px solid; } }
```

```html
<button class="heart" aria-pressed="false" aria-label="Like">
  <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
    <clipPath id="heart-shape"><path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 4-3 7-10 13z"/></clipPath>
    <g clip-path="url(#heart-shape)"><path class="wave" d="M-6 2q4.5-3 9 0t9 0 9 0 9 0V30H-6z" fill="#dc2626"/></g>
    <path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 4-3 7-10 13z" fill="none" stroke="currentColor" stroke-width="1.5"/>
  </svg>
</button>
```

The hold fill keeps running under reduced motion because it shows how long is left. The heart needs a unique `clipPath` id each time it's repeated.
