# Glassmorphism and liquid glass

Values are starting points. Derive colours from the project's palette.

## Glassmorphism

What makes it read as glass: a varied backdrop, a translucent fill, blur, a thin edge lit from above, and a soft shadow that lifts it.

```css
:root {
  --glass-bg: rgb(255 255 255 / .62);
  --glass-edge: rgb(255 255 255 / .7);
  --glass-shine: inset 0 1px 0 rgb(255 255 255 / .8);
  --glass-shadow: 0 8px 32px rgb(15 23 42 / .12);
}
.dark { /* or the project's own dark selector */
  --glass-bg: rgb(15 23 42 / .55);
  --glass-edge: rgb(255 255 255 / .12);
  --glass-shine: inset 0 1px 0 rgb(255 255 255 / .1);
  --glass-shadow: 0 8px 32px rgb(0 0 0 / .4);
}
.glass {
  background: var(--glass-bg);
  -webkit-backdrop-filter: blur(16px) saturate(160%);
  backdrop-filter: blur(16px) saturate(160%);
  border: 1px solid var(--glass-edge);
  box-shadow: var(--glass-shine), var(--glass-shadow);
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .glass { background: Canvas; } /* better: the project's solid surface colour */
}
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
  .glass { background: Canvas; backdrop-filter: none; -webkit-backdrop-filter: none; }
}
```

Replace `Canvas` with the project's solid surface colour, so text contrast stays known in dark mode. Keep blur values literal in the `-webkit-` line, because older Safari versions are unreliable with variables there.

Tailwind: `bg-white/60 backdrop-blur-lg backdrop-saturate-150 border border-white/70 shadow-lg`, with `dark:` pairs. Repeated on more than two elements, it belongs in a component or a utility.

**Opacity guide**

| Surface | Fill opacity |
|---|---|
| Little text, calm backdrop | .2–.45 |
| Cards with body text | .55–.75 |
| Sticky header over scrolling content | .7–.85 |
| Menus, dialogs, anything dense | .8–.95 |

**The backdrop.** If the page is flat, glass has nothing to show. Add two or three large, soft colour shapes from the palette, behind everything and `pointer-events: none`:

```css
body { isolation: isolate; }
body::before {
  content: ""; position: fixed; inset: 0; z-index: -1; pointer-events: none;
  background:
    radial-gradient(40rem 40rem at 10% 0%, color-mix(in oklab, var(--primary) 35%, transparent), transparent 70%),
    radial-gradient(36rem 36rem at 90% 30%, color-mix(in oklab, var(--accent) 30%, transparent), transparent 70%);
}
```

Place the colour where the glass is, not in empty corners. Match `z-index` to the page's own stacking: a wrapper with an opaque background would hide this layer.

## Diagnosing broken glass

| Symptom | Usual cause | Fix |
|---|---|---|
| No visible blur | Flat backdrop, or the fill is nearly opaque | Add a backdrop, or lower the opacity |
| Blur missing on an inner element (dropdown in a glass nav) | An ancestor with `backdrop-filter`, `filter`, `opacity` below 1, a mask or a blend mode limits what the child can see | Move the parent's blur to its `::before`, so parent and child are no longer nested effects |
| A `fixed` modal or menu is trapped inside the nav | `backdrop-filter` makes the element the containing block for fixed children | Same `::before` move, or render the modal at body level |
| Text unreadable over part of the page | Fill too thin for the lightest or darkest backdrop | Raise the opacity until `contrast.mjs` passes on both |
| Grey, dirty look | Blur without saturation, or black shadow on a coloured page | Add `saturate(140–180%)` and tint the shadow |
| Laggy scroll | Many or large blurred areas, or animated blur | Blur only a few elements, radius up to 20px, plain fill for list items |
| Square corners show behind the rounded ones | Blur on a pseudo-element without the radius | `border-radius: inherit` on it |

Moving blur off the parent:

```css
.nav { position: relative; isolation: isolate; }  /* keep an existing sticky/fixed position */
.nav::before {
  content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit;
  background: var(--glass-bg);
  -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px);
}
```

## Liquid glass

Clearer than frosted glass, with a bright rim, as if light bends at the edge. Use it for small floating controls: tab bars, pills, icon buttons, a player bar. On text-heavy cards use frosted glass.

The base look works in every browser:

```css
.liquid {
  position: relative; isolation: isolate; border-radius: 999px;
  background: rgb(255 255 255 / .18);
  -webkit-backdrop-filter: blur(6px) saturate(180%);
  backdrop-filter: blur(6px) saturate(180%);
  box-shadow:
    inset 0 1px 1px rgb(255 255 255 / .75),
    inset 0 -1px 1px rgb(255 255 255 / .25),
    inset 0 0 12px rgb(255 255 255 / .18),
    0 6px 24px rgb(0 0 0 / .18);
}
.liquid::after { /* rim light, brighter at two opposite corners */
  content: ""; position: absolute; inset: 0; padding: 1px; border-radius: inherit; pointer-events: none;
  background: linear-gradient(135deg, rgb(255 255 255 / .9), transparent 35%, transparent 65%, rgb(255 255 255 / .6));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}
```

**Real edge distortion** is an optional extra that renders only in Chromium browsers, through an SVG filter inside `backdrop-filter`. Other browsers may accept the syntax without drawing it, so `@supports` isn't a safe test. Enable it from script, with the base look underneath:

```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <filter id="liquid" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".008" numOctaves="2" seed="4" result="n"/>
    <feGaussianBlur in="n" stdDeviation="2" result="s"/>
    <feDisplacementMap in="SourceGraphic" in2="s" scale="40" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
</svg>
<script>
  if (navigator.userAgentData?.brands?.some(b => b.brand === "Chromium"))
    document.documentElement.classList.add("can-refract");
</script>
```
```css
.can-refract .liquid { backdrop-filter: url(#liquid) blur(3px) saturate(180%); }
```

Add it only if the user wants the full effect, and tell them which browsers show it. Text on such a clear fill depends heavily on the backdrop: check contrast, and raise the fill to .4–.6 or darken it if it fails.
