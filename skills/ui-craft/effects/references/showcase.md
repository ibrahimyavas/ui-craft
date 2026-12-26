# Showcase patterns

Contents: 1 Choosing · 2 Editing a hero · 3 Heroes · 4 Image sections · 5 Portfolio sections · 6 Page transitions · 7 Web effects · 8 Code

## 1. Choosing

One showpiece per page, on marketing or portfolio pages, never in dashboards. Names vary between sources; the descriptions are what this skill means by them.

Every pattern here:
- shows its headline and main button at once (headline painted within ~150ms, the whole entrance over by 1.2s);
- has a still version for reduced motion and a plain, swipeable or stacked version for phones;
- uses the project's own images. Without real images, say so and leave exact-size empty slots;
- can be reached by keyboard, and never takes over the scroll wheel or hides the cursor;
- stops when off screen. Heavy ones (WebGL, video, many particles) load after the text.

Ready kit parts: `expressive/text/media-masked-heading` (video text mask), `expressive/text/particle-text-canvas` (particle dispersion, burst), `expressive/text/halftone-reveal`, `blocks/heroes/dynamic-photo-slider-hero`. On the kit, hero timing follows `../motion/references/hero-recipes.md` and the intensity gates apply.

## 2. Editing a hero

Go through a hero or landing page in this order; earlier steps often make later ones unnecessary.

1. **Eyebrow**: delete the small label above the title unless it carries real news.
2. **Declutter**: one message, one main button, at most one more. Remove badges, chips and avatar rows.
3. **Typeface**: one with a character that fits the product, not the default.
4. **Font size**: larger title, shorter lines, 2–3 lines at most.
5. **Imagery**: the real product or place instead of decoration.
6. **Layout**: leave the centred stack; try a split, an offset, or text on calm space beside a large image.
7. **Header**: fewer links, same edges as the content, quiet button.
8. **Preloader**: none by default. Only for a scene that truly needs loading for over a second, with real progress, once per visit.
9. **Text reveal**: one, on the title only.
10. **Media switch**: change image or clip in place as steps or tabs change, with a control to pause.

## 3. Heroes

| Pattern | Behaviour | Build |
|---|---|---|
| **Animated logo reveal** | The mark draws itself, then moves to the header as the title appears | SVG line draw 600ms, then a shared element or `translate` + `scale`; first visit only |
| **Minimal hero reveal** | Title and one line rise from behind an edge, nothing else moves | `split-headline`, or masked lines 60ms apart |
| **Bold typography reveal** | Huge type fills the width, lines sliding in from their masks | `font-size: clamp(3rem, 14vw, 13rem)`; check long words and Turkish capitals (İ, Ş, Ğ need line height) |
| **Shrinking hero** | Full-bleed image pulls in to a rounded frame on scroll | `.hero-shrink` below |
| **Expanding hero reveal** | A small window grows to the full screen | `.hero-expand` below |
| **Abstract video hero** | Slow abstract footage behind the text | Muted, `playsinline`, poster, under ~3MB, pause button, scrim |
| **Circular hero reveal** | The scene opens as a growing circle | `clip-path: circle(0 at 50% 60%)` → `circle(75%)` |
| **Interactive headline** | Letters react to the pointer (weight, lift) | Variable font `font-variation-settings` by distance; one string for readers |
| **Particle burst** | Particles gather into, or burst from, the mark | Canvas, under ~1500 points, half on phones |
| **Ambient light** | A soft light drifts across the scene, as from a window | One large radial gradient moved with `transform` over 20s+. Choose light with a direction, not a blurred blob behind the title |
| **Liquid distortion** | The image ripples near the pointer | WebGL, or `feDisplacementMap` on a small area; still image on touch |
| **Stripe transition** | The image arrives in vertical or horizontal strips | 6–10 strips with `scaleY`, 50ms apart; one image, `background-position` per strip |
| **Scale-up reveal** | The image settles from 1.15 to 1 inside a still frame | `overflow: hidden` frame, 1s ease-out |
| **Curved reveal** | A curved edge sweeps up to uncover the scene | SVG path with equal point counts, or `clip-path: ellipse()` |

## 4. Image sections

| Pattern | Behaviour | Build |
|---|---|---|
| **Floating gallery** | Images of different sizes hover at different depths | Absolute positions in `%`, up to 8% parallax; two-column grid on phones |
| **Zoom reveal** | One image of a grid grows until it fills the screen | Sticky frame with `scrollProgress` → `scale` |
| **Exploding grid** | A stack in the centre flies out into a grid | FLIP: lay out the grid, start each from the centre, 40ms apart |
| **Edge to edge** | Images touch the screen edges with no gaps | `grid` with `gap: 0`, `width: 100%` (not `100vw`, it causes sideways scroll) |
| **Diagonal carousel** | Slides travel along a slope | Native scroll-snap for input, `translate` y from each slide's x |
| **Photo orbit** | Photos circle a centre or the title | One rotating parent, children turned back the other way; slow, pausable |
| **Image trio** | Three images overlap; the middle one leads | `rotate(-6deg)`, 0, `rotate(6deg)`; spread apart on view |

## 5. Portfolio sections

Projects are real links with text names, whatever the visual does.

| Pattern | Behaviour | Build |
|---|---|---|
| **Photo row** | One line of tall photos; the chosen one widens | Flex items, `flex-grow` changes on click or focus; keep it to ~6, since this is layout work |
| **Circle selector** | Projects on a dial; turning it picks one | Radio inputs underneath, `rotate` on the ring |
| **Hotel slider** | Large slide, with the next one showing at the edge, caption and counter | Scroll-snap, `scroll-padding`, previous and next buttons |
| **Picture in picture** | A small inset shows the next project, then swaps with the large one | Two layers, shared `view-transition-name` |
| **Invisible page change** | The picture stays still while the page changes around it | Shared element at the same size and place in both pages |
| **Thumbnail strip** | A strip of small images drives the large one | Buttons with `aria-current`; swap in place |
| **Arc scroll** | Cards pass along a wide arc | Scroll position → `rotate` around a point far below (`transform-origin: 50% 300%`) |

## 6. Page transitions

At most ~600ms in total, never on every click of an app. Browser support and router setup: `../motion/references/page-transitions.md`.

| Pattern | Behaviour | Build |
|---|---|---|
| **Blue scribble** | A thick hand-drawn line covers the screen, then erases itself | SVG path with a very wide stroke, `pathLength="1"`, dash offset 1 → 0 → -1; brand colour |
| **Clip reveal** | The new page is uncovered from one edge | `clip` below |
| **Fade and sweep** | The old page fades while a band passes over | Crossfade plus one element, `translateX(-100% → 100%)` |
| **Color stack** | Two or three coloured sheets pass one after another | Fixed panels, 70ms apart, `pointer-events: none` |
| **Diagonal clip reveal** | As clip reveal with a slanted edge | `diagonal` below |
| **Logo cover** | A panel with the logo covers, waits for the page, then leaves | Cover shown at least 300ms, and only as long as loading takes |

## 7. Web effects

| Effect | Behaviour | Build |
|---|---|---|
| **Video text mask** | Video plays inside big letters | `mix-blend-mode: screen` with black letters on a white layer over the video, or the kit part; real heading kept |
| **3D scroll character** | A model turns or walks with scrolling | three.js only if accepted; `scrollProgress` drives the clip; still image first |
| **Image stack intro** | Images pile up quickly, then the last one opens into the hero | 4–6 images, under 1.2s; skipped on return visits |
| **Elastic text** | Letters stretch towards the pointer and spring back | `scaleY` per letter with `spring` |
| **Particle dispersion** | Text or image scatters into particles and returns | Canvas; the text exists in the page |
| **Hover index** | A list of names; pointing at one shows its image beside the pointer | Image follows with `spring`; also on focus; thumbnails inline on touch |
| **3D object trail** | Copies of an object follow the pointer's path | 5–8 copies reused in a pool |
| **X-ray hover** | A round window shows a second layer (sketch, inside, before) | `.xray` below; on touch and keyboard a slider or toggle |
| **Rolodex carousel** | Cards flip over like an address file | `rotateX` around the bottom edge, `perspective: 1200px`; previous and next buttons |
| **Pixel storm** | The image breaks into square blocks and settles | Canvas grid of 12–20px blocks, 700ms |

## 8. Code

```css
/* Shrinking hero: only where scroll timelines exist; elsewhere the hero simply stays full */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: scroll()) {
    .hero-shrink { animation: hero-shrink linear both; animation-timeline: scroll(); animation-range: 0 80svh; }
  }
  .hero-expand { animation: hero-expand 1s cubic-bezier(.77,0,.175,1) both; }
}
@keyframes hero-shrink { from { clip-path: inset(0 round 0px); } to { clip-path: inset(6% 5% round 24px); } }
@keyframes hero-expand { from { clip-path: inset(35% 38% round 16px); } to { clip-path: inset(0 round 0px); } }

/* Page transitions: <html data-page="clip"> or "diagonal" */
[data-page]::view-transition-old(root) { animation: none; }
[data-page="clip"]::view-transition-new(root) { animation: page-clip .5s cubic-bezier(.77,0,.175,1) both; }
[data-page="diagonal"]::view-transition-new(root) { animation: page-diagonal .55s cubic-bezier(.77,0,.175,1) both; }
@keyframes page-clip { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0); } }
@keyframes page-diagonal { from { clip-path: polygon(0 0, 0 0, -40% 100%, -40% 100%); } to { clip-path: polygon(0 0, 140% 0, 100% 100%, -40% 100%); } }
@media (prefers-reduced-motion: reduce) { [data-page]::view-transition-new(root) { animation: none; } }

/* X-ray: two images in one cell; set --x and --y in px on pointermove */
.xray { display: grid; }
.xray > * { grid-area: 1 / 1; }
.xray > .inside { -webkit-mask: radial-gradient(circle var(--size, 0px) at var(--x, 50%) var(--y, 50%), #000 98%, transparent); mask: radial-gradient(circle var(--size, 0px) at var(--x, 50%) var(--y, 50%), #000 98%, transparent); }
.xray:hover { --size: 90px; }
.xray.all { --size: 200vmax; }
```

Put text outside an element whose `clip-path` moves, or it gets cut.
