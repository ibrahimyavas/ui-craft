# Design terms

When the user names one of these, this is what they mean and how to build it. Useful in the other direction too: offer the right word when they describe a look without knowing its name.

| Term | Means | Build |
|---|---|---|
| **Chromatic aberration** | Red and blue drift apart at the edges, like a cheap lens | Two offset copies of 1–2px, or `text-shadow: 1px 0 #f004, -1px 0 #00f4`; large type and images only |
| **Glassmorphism** | Frosted, see-through surface | `glass.md` |
| **Squircle** | Corner that flows into the side without a visible start | `border-radius: 28px; corner-shape: squircle;` older browsers keep the plain radius |
| **Mesh gradient** | Several colours melting into each other without a direction | `expressive/mesh-gradient`, or 3–4 radial gradients in neighbouring hues |
| **Dithering** | Shades made from a pattern of dots | `expressive/dither-wave`; one image or hero at most, never under text |
| **Bento grid** | Tiles of different sizes in one block | `ui/bento-grid`; sizes follow importance, and every tile has something real in it |
| **Duotone** | A photo in two colours | `.duotone` below |
| **Tabular figures** | Digits of equal width | `font-variant-numeric: tabular-nums` for tables, prices, timers |
| **Rubber banding** | Resistance past the end, then a spring back | `rubber` in `assets/motion.js` |
| **Halftone** | Newspaper-style dots that grow with darkness | `.halftone` below, or `expressive/text/halftone-reveal` |
| **Variable font** | One file with continuous weight and width | `font-weight: 100 900` in `@font-face`; animate weight on short text only |
| **Skeuomorphism** | Looks like the real object: a knob, leather, paper | One light direction, real materials; only where the likeness explains the control |
| **Scrim** | A dark or light veil that keeps text on an image readable | `.scrim` below |
| **Negative space** | Emptiness that gives the content weight | More space around the one important thing, not everywhere equally |

```css
/* Eased gradient: extra stops remove the hard line where a two-stop gradient ends */
.scrim { position: relative; isolation: isolate; }
.scrim::after { content: ""; position: absolute; inset: 40% 0 0; z-index: 1; pointer-events: none;
  background: linear-gradient(to top, rgb(0 0 0 / .78), rgb(0 0 0 / .7) 25%, rgb(0 0 0 / .45) 55%, rgb(0 0 0 / .16) 80%, transparent); }
.scrim > .text { position: relative; z-index: 2; }

.duotone { position: relative; isolation: isolate; background: var(--light, #fde68a); }
.duotone img { display: block; width: 100%; filter: grayscale(1) contrast(1.1); mix-blend-mode: multiply; }
.duotone::after { content: ""; position: absolute; inset: 0; background: var(--dark, #1e3a5f); mix-blend-mode: lighten; pointer-events: none; }

.halftone { position: relative; isolation: isolate; overflow: hidden; filter: contrast(12); background: #fff; }
.halftone img { display: block; width: 100%; filter: grayscale(1) blur(1px); }
.halftone::after { content: ""; position: absolute; inset: 0; background: radial-gradient(circle, #000, #fff) 0 0 / 6px 6px; mix-blend-mode: screen; opacity: .6; }
```

Measure the text against the scrim over the brightest photo it will carry, with `<plugin>/scripts/contrast.mjs`.
