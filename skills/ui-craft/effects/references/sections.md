# Navigation, CTA and footer patterns

These replace a section's structure, so use them only when the user asks for that section to change. Keep its links, labels and order. Choose one signature pattern per page: a morphing menu, a physics CTA and a curtain footer together fight each other.

Names vary between sources; the descriptions here are what this skill means by them. `spring`, `scrollProgress` and `rope` come from `assets/motion.js`.

## Navigation

Every menu: a real `<button aria-expanded aria-controls>`, closes with Escape and returns focus to the button, closed content is `inert` or hidden, page scroll locked only for full-screen ones, 250–450ms open and faster close.

| Pattern | How it behaves | Build |
|---|---|---|
| **Morphing navigation** | The pill itself grows into the menu panel | Animate `clip-path: inset(… round …)` on a full-size panel; content fades in after ~100ms |
| **Top morphing navigation** | Full bar shrinks to a floating pill on scroll | Toggle a class past ~80px; animate `max-width`, padding and radius once, not on every scroll event |
| **Layered drawer** | Two or three coloured sheets slide in behind each other, the menu last | Same `translateX`, staggered 60ms |
| **Right side drawer** | Classic drawer, well executed | `translateX(100%)` → 0, width `min(420px, 100vw)`, dimmed page |
| **Bottom morphing navigation** | Floating bar at thumb height grows upward | As morphing, `inset` from the bottom; respect the safe area. Best on phones |
| **Serif side drawer** | Few links, very large serif type, much space | Drawer plus 40–64px display serif; only if the project owns such a font or agrees to one |
| **Diagonal full screen** | A slanted edge sweeps across | `clip-path: polygon()` with equal point counts |
| **Minimal top morph** | A thin bar lengthens downward to show the links | `grid-template-rows: 0fr → 1fr` |
| **Page drop navigation** | The page slides down and tilts back, revealing the menu above or behind | `transform` on one page wrapper. A transform changes how `fixed` children behave, so keep those outside it |
| **Push-down drawer** | The menu opens in the flow and the whole page moves down | Below |

```css
.push { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .35s cubic-bezier(.2,.8,.2,1); }
.push > div { overflow: hidden; min-height: 0; visibility: hidden; transition: visibility .35s; }
.push.open { grid-template-rows: 1fr; }
.push.open > div { visibility: visible; }
@media (prefers-reduced-motion: reduce) { .push, .push > div { transition: none; } }
```

## Interactive CTA sections

The real button is always visible and works without the effect. The effect must not delay the click.

| Pattern | Idea | Build and limits |
|---|---|---|
| **Type-in** | The visitor types into the headline ("I want to build ___") and the CTA uses the answer | A labelled input; the text is passed on, never sent anywhere before submit |
| **Physics drop** | Words or badges fall and pile up | A physics library only if the user agrees; up to ~25 bodies, start on view, stop when at rest; reduced motion shows the pile |
| **Light stripes** | Slim beams move behind the button | 3–5 gradient strips moved with `transform`, 8s or slower |
| **Marquee CTA** | Large text runs across; the CTA sits in or over it | Two copies, `translateX(-50%)`, the copy `aria-hidden`; pause on hover and focus, and offer a pause control if it runs over 5s |
| **Scroll story** | A pinned scene moves through 3–4 steps to the CTA | `position: sticky` plus `scrollProgress`; never take over the scroll wheel; on phones use plain stacked steps |
| **Card-fan CTA** | Stacked cards fan out on view or hover | `rotate(calc((var(--i) - 2) * 8deg))` around `50% 120%` |

## Scroll footers

Contact and legal links must be reachable by keyboard and on short screens. If the footer is taller than the viewport, sticky and fixed tricks cut it off: fall back to a normal footer.

| Pattern | Behaviour | Build |
|---|---|---|
| **Reveal footer** | The page lifts away and uncovers a still footer | `footer { position: sticky; bottom: 0; z-index: 0 }`, `main { position: relative; z-index: 1; background: <page colour> }` |
| **Peeking footer** | A strip of it shows early and invites the scroll | `footer { position: sticky; bottom: calc(56px - var(--footer-h)); }`, with `--footer-h` measured by a `ResizeObserver` (a percentage would refer to the page, not the footer); plain footer on phones |
| **Lift-off footer** | The last section rises, shrinks slightly and rounds its corners | `scrollProgress` → `scale(1 → .94)` and radius |
| **Spinning record** | A disc turns with scrolling | `rotate(progress × 360deg)`; decorative, `aria-hidden` |
| **Curtain footer** | Two halves part to show it | Two panels, `scaleX(1 → 0)` from the outer edges, `pointer-events: none` |
| **Slide-over footer** | The footer slides up over the last section, which stays put | Last section `position: sticky; top: 0`, footer `position: relative; z-index: 1` with an opaque background |
