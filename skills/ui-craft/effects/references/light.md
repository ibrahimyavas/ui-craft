# Gradient borders, glow, aurora, grain

These are accents, so choose one focal point per view: the main button, the recommended plan, the hero backdrop. Take colours from the project's palette. A purple-to-blue gradient that belongs to no brand is the quickest way to look machine-made.

## Gradient border

Opaque surface, simplest, and it respects the radius:

```css
.grad-border {
  border: 1px solid transparent;
  background:
    linear-gradient(var(--surface), var(--surface)) padding-box,
    linear-gradient(135deg, var(--primary), var(--accent)) border-box;
}
```

Translucent surface (glass): the fill above would show through, so mask a pseudo-element instead:

```css
.grad-ring { position: relative; }
.grad-ring::before {
  content: ""; position: absolute; inset: 0; padding: 1px; border-radius: inherit; pointer-events: none;
  background: linear-gradient(135deg, var(--primary), transparent 50%, var(--accent));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}
```

`border-image` ignores `border-radius`; replace it if you find it on a rounded element.

## Glow

Glow needs a darker surround. On a white page it looks like a stain, so use a tinted shadow there: `0 8px 24px -6px color-mix(in srgb, var(--primary) 45%, transparent)`.

```css
.glow {
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--primary) 50%, transparent),
    0 0 16px color-mix(in srgb, var(--primary) 40%, transparent),
    0 0 48px color-mix(in srgb, var(--primary) 20%, transparent);
}
```

A tight layer plus a wide faint one looks like light; one big blur looks like fog. To fade it in on hover, put the shadow on a pseudo-element and animate its `opacity`.

## Aurora backdrop

Two to four large radial gradients at 15–40% strength behind the content. The snippet under "The backdrop" in `glass.md` is this effect. Radial gradients that fade to transparent are already soft; adding `filter: blur(80px)` costs performance for no visible gain.

Check text contrast against the strongest point of the gradient, not its average. If the backdrop drifts, move it with `transform`, slowly (20s or more), and stop it under `prefers-reduced-motion`.

## Grain

Fine noise that hides gradient banding and adds a printed feel. If you notice it as a pattern, it's too strong.

```css
.grain { position: relative; isolation: isolate; }
.grain::after {
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: .06;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

Opacity .03–.08. Put it on the backdrop or hero, below the text (give content `position: relative; z-index: 1`), not across the whole scrolling page.

## Gradient text

Only for one short heading. Check both ends of the gradient for contrast, and restore a plain colour in high-contrast mode:

```css
.grad-text { background: linear-gradient(90deg, var(--primary), var(--accent)); -webkit-background-clip: text; background-clip: text; color: transparent; }
@media (forced-colors: active) { .grad-text { background: none; color: CanvasText; } }
```

Descenders (g, y, ğ, ş) can be cut off; a little `padding-bottom` fixes it.
