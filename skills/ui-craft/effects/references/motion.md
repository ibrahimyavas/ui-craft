# Motion catalogue

Contents: 1 Rules · 2 Shared tools · 3 Premium UI animations · 4 Motion design effects · 5 Physical effects

Names vary between sources; the descriptions here are what this skill means by them.

## 1. Rules

- **Motion needs a job**: show where something came from, confirm an action, or mark the one moment worth remembering. One showpiece per page; everything else stays under 300ms.
- **Animate `transform`, `opacity` and small `clip-path`s.** Blur up to 12px on small areas and only briefly.
- **Exits are faster than entrances** (about 60%).
- **Reduced motion** gets the end state or a short fade, never a blank space. Anything flashing stays under three flashes a second.
- **Content exists without JavaScript.** Hide things for a reveal only once a script has added `.js` to `<html>`.
- **Loops stop** when off screen or when the tab is hidden.
- **Animated text** stays one readable string: put it in `aria-label` on an element with a role, or as visually hidden text, and set the split letters `aria-hidden`.
- Curves: enter `cubic-bezier(.2,.8,.2,1)`, exit the same curve but shorter, travel on screen `cubic-bezier(.77,0,.175,1)`, playful `cubic-bezier(.34,1.56,.64,1)`.

- **Frame rate.** Aim for 60fps. Deliberately stepped motion (stop-motion look) stays at 24fps or more.

Small, everyday interactions are in `micro.md`; heroes, galleries, portfolios, page transitions and web effects in `showcase.md`.

If the project already has an animation library (Motion, GSAP), use it instead of the helper below. In projects on the kit, use the presets in `../motion/references/motion-presets.md`: its curves and durations replace the ones here, and its intensity gates decide whether a showpiece is allowed.

## 2. Shared tools

Copy only the functions you need from `<plugin>/skills/ui-craft/effects/assets/motion.js`:

| Function | Does |
|---|---|
| `spring(onUpdate, opts)` → `{ to, stop }` | Follows a target with weight; jumps under reduced motion |
| `reveal(selector, stagger)` | Adds `.in` when elements enter the view, with a stagger inside each group |
| `scrollProgress(el, onUpdate)` | 0 → 1 while the element crosses the screen; listens only while visible. Something at the very end of the page can't cross fully, so it stops well before 1: rescale to the range it reaches |
| `rope(options)` → `{ points, step }` | Hanging chain of points for ropes, tags and cables |
| `roll`, `rubber`, `holdToConfirm`, `glide` | Small interactions, explained in `micro.md` |

```css
.js .reveal { opacity: 0; transform: translateY(12px); transition: opacity .5s, transform .5s cubic-bezier(.2,.8,.2,1); transition-delay: var(--d, 0ms); }
.js .reveal.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .js .reveal { transform: none; transition: opacity .2s; transition-delay: 0ms; } }
```

## 3. Premium UI animations

| Effect | Behaviour | Build |
|---|---|---|
| **Bending photo zoom** | A photo bows slightly while growing to full size | View Transition or FLIP, plus an SVG displacement or WebGL plane peaking mid-way; without it a plain zoom |
| **Blurred page slide** | Old page slides out blurred, the new one slides in and sharpens | View Transitions: 24px travel, `blur(8px)` → 0, 300ms |
| **Rim glow button** | A light runs along the edge near the pointer | `.grad-ring` from `light.md` with `radial-gradient(80px at var(--x) var(--y), …)`, pointer position in variables; full even ring on focus |
| **Magnetic slider** | The thumb snaps softly to marks | Native `input[type=range]` underneath for keyboard; `spring` moves the drawn thumb |
| **Fast-exit modal** | Opens in 250ms, closes in 120ms | Below |
| **Staggered fade-in** | List items arrive one after another | For one list, not every section of the page. `reveal`, 40–60ms apart, at most ~8 steps |
| **Traveling tooltip** | One tooltip glides between toolbar items instead of blinking | One shared element moved by `transform`; appears at once when already open; also on focus, closes with Escape |
| **Dot matrix loaders** | A small grid of dots plays a pattern | Below; pair with text saying what is loading |
| **Gap-opening reorder** | While dragging, neighbours move aside to show the drop place | `translateY(rowHeight)` on the rows after the gap; also needs up/down buttons or keys, and announces the new position |
| **Gravity dissolve** | A deleted item breaks into pieces that fall | Canvas snapshot or ~60 pieces for 500ms; the space then closes. Keep Undo available |

```css
dialog { opacity: 0; transform: translateY(8px) scale(.98); transition: opacity .12s ease-out, transform .12s cubic-bezier(.2,.8,.2,1), display .12s allow-discrete, overlay .12s allow-discrete; }
dialog[open] { opacity: 1; transform: none; transition: opacity .25s, transform .25s cubic-bezier(.2,.8,.2,1), display .25s allow-discrete, overlay .25s allow-discrete; }
@starting-style { dialog[open] { opacity: 0; transform: translateY(12px) scale(.97); } }
@media (prefers-reduced-motion: reduce) { dialog, dialog[open] { transform: none; } }

.dots { display: grid; grid-template-columns: repeat(4, 5px); gap: 4px; width: max-content; }
.dots i { width: 5px; height: 5px; border-radius: 50%; background: currentColor; opacity: .2; animation: dot 1.2s infinite; animation-delay: calc((var(--c) + var(--r)) * 90ms); }
@keyframes dot { 0%, 60%, 100% { opacity: .2; } 25% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .dots i { animation: none; opacity: .6; } }
```

Give each dot its column and row as `--c` and `--r` (0–3).

## 4. Motion design effects

| Effect | Good for | Build and limits |
|---|---|---|
| **Zoom through** | Moving from overview into detail | Scale the frame up past the screen while the next scene scales from .9; at most once, disorienting in series |
| **Pop-in** | Badges, confirmations | scale .8 → 1 with the playful curve, 250ms |
| **Liquid transition** | Scene change in playful brands | SVG path wave rising across, equal point counts |
| **Count-up** | One to three key numbers | ~1s on view, `tabular-nums`, exact final value already in the HTML |
| **Particles** | Celebration, atmosphere | Canvas, under ~80, stops off screen |
| **Mask transition** | Image reveals | `clip-path: inset()` or `circle()` |
| **Kinetic typography** | A short headline | Split into words, 60ms stagger; real text kept for readers |
| **Shape morph** | Icon state changes (play ↔ pause) | Paths with the same commands, 200ms |
| **Parallax** | Depth in a hero | Layers differ by under ~15%; CSS scroll timelines or `scrollProgress`; off on phones |
| **Glitch** | Tech, games, music | Two offset colour copies, under 400ms, once on hover or enter; no rapid flashing |
| **Burst** | Like, success | 8–12 lines from the centre, 400ms |
| **Shape transition** | A card becomes the page or a panel | View Transitions with a shared `view-transition-name`, unique per page |
| **Typewriter** | One short line | 30–50ms per letter; space reserved so nothing jumps |
| **Motion trail** | Fast-moving objects | 3–5 fading copies, only while moving |
| **Flip** | Two sides of one card | `rotateY(180deg)`, `backface-visibility: hidden`; flips by click too, hidden side `inert` |
| **Liquid motion** | Blobs that merge | SVG blur + contrast filter on a small area, no text inside |
| **Line draw** | Logos, diagrams, underlines | `pathLength="1"`, dash offset 1 → 0 |
| **Overshoot** | Toggles, drops | Playful curve or `spring` with damping 14 |
| **Light sweep** | A main button or logo, once | Shine sweep in `buttons.md` |
| **Impact shake** | Something heavy lands; a wrong password | Under 300ms, up to 6px, dying away; a message as well. Shake the element, not the page |

## 5. Physical effects

Used as a showpiece: one per page, with a still version for reduced motion and touch.

| Effect | Behaviour | Build |
|---|---|---|
| **Cursor steering** | An object leans or drives towards the pointer | `spring` on x and y, tilt up to 10°; never hide or slow the real cursor |
| **Slide-out** | Objects slide with inertia and friction | velocity × .92 per frame, or `spring` with low stiffness |
| **Rope physics** | Tags or cables hang and swing | `rope`, drawn as a canvas or SVG line; content at the end stays a normal link |
| **Instancing** | Hundreds of identical objects move together | WebGL `InstancedMesh`; only if the project has or accepts three.js. Below ~100, plain canvas |
| **Rail carousel** | Cards travel along a curved track | Native scroll-snap for input, position drives `offset-path` or a transform |
| **Magnifier lens** | A round lens enlarges the image below | A second copy with a larger `background-size` inside a circle; on touch, tap to zoom |
| **Pendulum** | A sign or lamp swings and settles | `angle += velocity`, `velocity += -k·sin(angle) − c·velocity`, `transform-origin: top` |
| **Globe flight** | Arcs fly between cities | Canvas or three.js, lazily loaded; static map as fallback, real routes only |
| **Torn paper** | An image tears along a rough edge | Two copies with matching jagged `clip-path`s, moved apart 8–20px and turned 1–3°, thin white fibre edge |
