# Motion presets and rules

All values live in `kit/src/lib/motion.ts` (`EASE`, `EASE_ARRAY`, `DUR`, `SPRING`, `TWEEN`, `FROM`, `stagger`, `reduce`). Copy that file into the project (`src/lib/motion.ts`) and import from `@/lib/motion`. Never type a raw cubic-bezier or duration in a component.

## Should it animate at all?

| How often the user sees it | Motion |
|---|---|
| 100+ times a day (shortcuts, command palette, typing) | None |
| Tens of times (hover, list navigation, tabs) | Near-invisible (opacity/colour ≤ 150ms) or none |
| Occasionally (modal, drawer, toast, page change) | Standard presets |
| Rarely / first time (hero, onboarding, success) | Room for character |

- Keyboard-triggered actions never animate.
- Every animation has a named purpose: feedback, spatial continuity, state change, avoiding a teleport, explanation (marketing), delight (rare moments only). "Looks cool" is not a purpose.
- Data the user reads or acts on doesn't move for style.

## Choosing the tool (cheapest first)

1. CSS transition: hover, press, toggled state. Also anything re-triggered quickly (toasts, toggles), because transitions retarget while keyframes restart.
2. `@starting-style`: entry of an element that just mounted.
3. CSS keyframes: fixed sequences, and **anything that runs during page load/hydration** (hero entrances): stays smooth while the main thread is busy.
4. WAAPI (`el.animate`): programmatic, no library.
5. Motion (`motion/react`): springs, `layout`, exit animations (`AnimatePresence`), gestures, scroll-linked values. Install with `npm i motion` only when one of these is needed.

## Properties

- Animate `transform` and `opacity`. `filter`/`clip-path` sparingly. Never width/height/top/left/margin (height only for accordions, already handled by the kit).
- Size changes → `scale`; position → `translate`; show/hide → `opacity` then `visibility:hidden`.
- Never `transition: all`. Never enter from `scale(0)`; start at 0.94–0.97 with opacity 0.
- Popovers/menus/tooltips grow from their trigger; modals from the centre.
- Blur ≤ 20px; 2px blur during a crossfade hides the double image.
- `will-change` only after measuring a problem, only on the moving element.
- In React never `setState` per frame: use motion values or write `ref.current.style`.

## Timing

| Thing | Duration | Curve |
|---|---|---|
| Press feedback (`:active` scale 0.97) | `DUR.press` 140 | `EASE.out` |
| Tooltip / small popover | `DUR.tooltip` 150 | `EASE.out` |
| Dropdown / select | `DUR.menu` 200 | `EASE.out` |
| Generic enter / exit | `DUR.enter` 240 / `DUR.exit` 160 | `EASE.out` |
| Modal | `DUR.modal` 300 | `EASE.out` or `SPRING.smooth` |
| Drawer / sheet | `DUR.drawer` 420 | `EASE.drawer` |
| Page transition | `DUR.page` 320 | `EASE.out` |
| One hero element | `DUR.heroItem` 600 | `EASE.out` / `SPRING.gentle` |
| Whole hero sequence | ≤ `DUR.hero` 1200 | — |

Exits are shorter than entries and leave the way they came. Springs (`SPRING.*`) for drag, interruptible gestures and layout changes. No visible overshoot: `snappy` and `smooth` have bounce 0; `gentle` has a 0.08 hint for hero elements only. Never `hover:scale` on cards (surface or colour step instead); press scale 0.97–0.98 on buttons only.

## Choreography

Cast every moving element before writing code:

- **Lead**: moves first and farthest (usually the headline or the changed object). Exactly one per moment.
- **Support**: follows with smaller movement (subtitle, CTA, image).
- **Decoration**: fades only (background, ornaments).
- **Still**: does not move (nav, body text below the fold).

Relationships: *Together* (same object), *Overlap* (stagger: next starts before previous ends; the default), *Sequence* (only when cause must precede effect), *Carry* (animate the parent, children ride along). One entrance per container: don't animate a parent and stagger its children. Stagger with `stagger(i, step)`: 30–60ms steps for product UI (total < 300ms), 80–150ms for marketing; only the first ~6 items of a long list. Accents land in the last 20% of the timeline. Choreography never blocks clicks.

Navigation direction: forward enters from the right, back from the left; exits are simultaneous and shorter.

Idle loops (attention pulses, demo replays) start after ~2.5s, repeat ~every 6s, pause on interaction and when off-screen.

## Intensity gates (from the site's motion intensity answer)

| Intensity | Allowed |
|---|---|
| Sakin | One hero entrance, section reveals (`useReveal`), enter/exit on overlays. |
| Dengeli | + one scroll moment (CSS scroll timeline: progress bar, section fade-in) and page transitions. |
| İfadeli | + texture/demo hero, parallax (≤ 15%), pinned/stacked scroll story. Marketing pages only; never in app or dashboard screens. |

Parallax and scroll-floating elements are a classic generated-UI tell (see build mode `anti-slop.md`): use them only when the user picked İfadeli for this site.

## Reduced motion

The kit's `tokens.css` already shortens every CSS animation/transition under `prefers-reduced-motion: reduce` and shows `[data-reveal]` content immediately. For Motion, wrap the app in `<MotionConfig reducedMotion="user">` and pass `reduce(FROM.rise)` to `initial` so opacity stays but movement goes. Canvas/texture loops render one static frame.

## Performance budget

16.7ms/frame at 60Hz, 8ms at 120Hz: design for 8. Test with 4× CPU throttling. CSS/WAAPI transform and opacity can run off the main thread; Motion layout animations, `onUpdate` and per-frame motion values cannot. Layout shift is fixed at its cause (reserve space, explicit sizes, matching fallback font metrics, tabular numbers): never by hiding content with an animation.
