# Future medieval

Gothic craft seen through science fiction: a reliquary built by a spaceship yard. Dark forged surfaces, engraved metal edges, cut corners, and one light source that could be an ember, stained glass or a reactor.

What makes it read: **metal edge + cut corner + one inner light**. Without the light it's a fantasy game menu; without the metal and ornament it's plain cyberpunk. Keep both halves.

Good for games, music, fashion, events, portfolios, creative tools. On a bank or a health form, say it's a loud choice and offer to limit it to the hero and main button.

## Materials

```css
:root {
  --fm-page: #0b0c10;
  --fm-steel: #171a21;            /* surface */
  --fm-steel-hi: #242934;         /* light catching the top */
  --fm-text: #e6e3da;             /* parchment, softer than white */
  --fm-muted: #a5a294;
  --fm-metal: linear-gradient(145deg, #f1ead6, #8d8672 22%, #3d3a33 45%, #cfc6ab 62%, #5a5548 80%, #e9e0c4);
  --fm-light: #ff6b3d;            /* the one light: ember, or the project's own accent */
}
```

Use the brand's accent as `--fm-light`. Metal may be silver, iron or old gold; pick one for the whole page.

## Panel

```css
.fm-panel {
  position: relative;
  color: var(--fm-text);
  border: 1px solid transparent;
  border-radius: 0;
  background:
    radial-gradient(120% 70% at 50% 0%, color-mix(in srgb, var(--fm-light) 12%, transparent), transparent 70%) padding-box,
    linear-gradient(var(--fm-steel-hi), var(--fm-steel) 40%) padding-box,
    var(--fm-metal) border-box;
  box-shadow: 0 18px 40px -16px rgb(0 0 0 / .8);
}
.fm-panel::before {                /* engraved inner line: dark groove with a lit lower lip */
  content: ""; position: absolute; inset: 6px; pointer-events: none;
  border: 1px solid rgb(0 0 0 / .55);
  box-shadow: 0 1px 0 rgb(255 255 255 / .07), inset 0 1px 0 rgb(255 255 255 / .05);
}
@supports (corner-shape: bevel) {
  .fm-panel { border-radius: 16px; corner-shape: bevel; }
  .fm-panel::before { border-radius: 12px; corner-shape: bevel; }
}
```

`corner-shape` cuts real corners while the border, shadow and focus outline follow the shape. Browsers without it get square corners, which still suit the style. `bevel` feels armoured, `scoop` more like a carved plaque. Avoid cutting corners with `clip-path` on the element itself: it also cuts off the shadow and the focus outline.

The inner line needs at least 16px of padding around the text; leave it out on small elements.

**The chosen panel** (recommended plan, active card), one per view: add the light.

```css
.fm-lit { box-shadow: 0 0 0 1px color-mix(in srgb, var(--fm-light) 55%, transparent), 0 0 36px -4px color-mix(in srgb, var(--fm-light) 45%, transparent); }
```

## Ornament

Two strengths. **Carved** is the default: the user who asks for medieval usually wants to see it. Use **restrained** when they ask for something quieter or more futuristic, or on dense product screens: panels as above, plus only the seal below.

Ornament sits where medieval builders put it: corners, tops, joints and thresholds. It never goes behind body text at a strength you notice. The SVGs are masks, so they take the metal or the light as their colour; the frame is the exception and has its colour written inside (`%23b9ad8c`).

**Carved frame.** Replaces the plain engraved line of `.fm-panel`. Needs 24px or more padding, and suits cards, not small controls.

```css
.fm-carved::before {
  inset: 4px; border: 28px solid transparent; border-radius: 0; box-shadow: none;
  border-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' width='120' height='120' fill='none' stroke='%23b9ad8c' stroke-width='1'%3E%3Cg id='c'%3E%3Cpath d='M40 4H25A7 7 0 0 1 17 11 7 7 0 0 1 11 17 7 7 0 0 1 4 25V40'/%3E%3Cpath d='M40 8H29A9 9 0 0 1 20 16M8 40V29A9 9 0 0 1 16 20' opacity='.45'/%3E%3Cpath d='M4 4C10 5 13 8 14 14 8 13 5 10 4 4Z' fill='%23b9ad8c' stroke='none'/%3E%3Cpath d='M20 16C25 17 27 21 26 26 21 27 17 25 16 20' opacity='.8'/%3E%3Ccircle cx='22' cy='22' r='1.6' fill='%23e9e0c4' stroke='none'/%3E%3C/g%3E%3Cuse href='%23c' transform='matrix(-1 0 0 1 120 0)'/%3E%3Cuse href='%23c' transform='matrix(1 0 0 -1 0 120)'/%3E%3Cuse href='%23c' transform='matrix(-1 0 0 -1 120 120)'/%3E%3Cpath d='M40 4H80M40 116H80M4 40V80M116 40V80'/%3E%3Cpath d='M40 8H80M40 112H80M8 40V80M112 40V80' opacity='.45'/%3E%3C/svg%3E") 40 / 28px;
}
@supports (corner-shape: bevel) { .fm-carved::before { border-radius: 0; } }
```

**Finial** on the one chosen panel. The seal is its restrained version.

```css
.fm-finial::after {
  content: ""; position: absolute; left: 50%; top: -30px; width: 48px; height: 40px; transform: translateX(-50%); pointer-events: none;
  background: linear-gradient(#fff3dc, var(--fm-light) 55%, #8d8672);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 40' width='48' height='40'%3E%3Cpath d='M24 0C29 8 30 13 26 20H22C18 13 19 8 24 0ZM21 21C17 13 8 11 5 17 3 22 8 26 12 23 11 20 9 20 8 21 9 16 16 17 19 23ZM27 21C31 13 40 11 43 17 45 22 40 26 36 23 37 20 39 20 40 21 39 16 32 17 29 23ZM14 25H34V28H14ZM22 29H26L25 40H23Z'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 40' width='48' height='40'%3E%3Cpath d='M24 0C29 8 30 13 26 20H22C18 13 19 8 24 0ZM21 21C17 13 8 11 5 17 3 22 8 26 12 23 11 20 9 20 8 21 9 16 16 17 19 23ZM27 21C31 13 40 11 43 17 45 22 40 26 36 23 37 20 39 20 40 21 39 16 32 17 29 23ZM14 25H34V28H14ZM22 29H26L25 40H23Z'/%3E%3C/svg%3E") center / contain no-repeat;
}
.fm-seal::after {
  content: ""; position: absolute; top: -6px; left: 50%; width: 11px; height: 11px;
  transform: translateX(-50%) rotate(45deg); pointer-events: none;
  background: var(--fm-light); border: 1px solid #cfc6ab;
}
```

Leave about 32px free above the panel, or the finial hits the content there. Where cards stack on phones the gap is usually smaller, so shrink it there: `@media (max-width: 800px) { .fm-finial::after { width: 30px; height: 25px; top: -18px; } }`, using the project's own breakpoint.

**Arcade.** A row of pointed arches hanging under the header. Once per page. The header must be positioned (`relative` or `sticky`).

```css
.fm-arcade::after {
  content: ""; position: absolute; left: 0; right: 0; top: 100%; height: 22px; pointer-events: none;
  background: linear-gradient(#b9ad8c, #5a5548); opacity: .55;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 22' width='28' height='22' fill='none' stroke='%23000'%3E%3Cpath d='M0 .5H28' /%3E%3Cpath d='M0 0V3C1 11 8 13 14 21.5 20 13 27 11 28 3V0' stroke-width='1.3'/%3E%3Cpath d='M5 0V3C6 8 11 10 14 14.5 17 10 22 8 23 3V0' opacity='.65'/%3E%3Cpath d='M14 3L16.5 6 14 9 11.5 6Z' fill='%23000'/%3E%3C/svg%3E") center top / 28px 22px repeat-x;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 22' width='28' height='22' fill='none' stroke='%23000'%3E%3Cpath d='M0 .5H28' /%3E%3Cpath d='M0 0V3C1 11 8 13 14 21.5 20 13 27 11 28 3V0' stroke-width='1.3'/%3E%3Cpath d='M5 0V3C6 8 11 10 14 14.5 17 10 22 8 23 3V0' opacity='.65'/%3E%3Cpath d='M14 3L16.5 6 14 9 11.5 6Z' fill='%23000'/%3E%3C/svg%3E") center top / 28px 22px repeat-x;
}
```

**Rose window.** One large, faint window behind the hero, in the light's colour. Put it on the hero's empty side and stop it before the text.

```css
.fm-rose { position: relative; isolation: isolate; }
.fm-rose::before {
  content: ""; position: absolute; z-index: -1; pointer-events: none; right: 0; top: 0; width: min(440px, 60vw); aspect-ratio: 1; opacity: .38;
  background: radial-gradient(circle, #ffe2c4, var(--fm-light) 30%, #6b4a3c 75%, #3d3a33);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none' stroke='%23000' stroke-width='1.4'%3E%3Ccircle cx='200' cy='200' r='196'/%3E%3Ccircle cx='200' cy='200' r='186'/%3E%3Ccircle cx='200' cy='200' r='126'/%3E%3Ccircle cx='200' cy='200' r='34'/%3E%3Ccircle cx='200' cy='200' r='22'/%3E%3Cg id='p'%3E%3Cpath d='M200 200C176 150 176 110 200 74 224 110 224 150 200 200Z'/%3E%3Cpath d='M200 74C186 54 186 36 200 18 214 36 214 54 200 74Z'/%3E%3Ccircle cx='200' cy='112' r='9'/%3E%3C/g%3E%3Cuse href='%23p' transform='rotate(30 200 200)'/%3E%3Cuse href='%23p' transform='rotate(60 200 200)'/%3E%3Cuse href='%23p' transform='rotate(90 200 200)'/%3E%3Cuse href='%23p' transform='rotate(120 200 200)'/%3E%3Cuse href='%23p' transform='rotate(150 200 200)'/%3E%3Cuse href='%23p' transform='rotate(180 200 200)'/%3E%3Cuse href='%23p' transform='rotate(210 200 200)'/%3E%3Cuse href='%23p' transform='rotate(240 200 200)'/%3E%3Cuse href='%23p' transform='rotate(270 200 200)'/%3E%3Cuse href='%23p' transform='rotate(300 200 200)'/%3E%3Cuse href='%23p' transform='rotate(330 200 200)'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none' stroke='%23000' stroke-width='1.4'%3E%3Ccircle cx='200' cy='200' r='196'/%3E%3Ccircle cx='200' cy='200' r='186'/%3E%3Ccircle cx='200' cy='200' r='126'/%3E%3Ccircle cx='200' cy='200' r='34'/%3E%3Ccircle cx='200' cy='200' r='22'/%3E%3Cg id='p'%3E%3Cpath d='M200 200C176 150 176 110 200 74 224 110 224 150 200 200Z'/%3E%3Cpath d='M200 74C186 54 186 36 200 18 214 36 214 54 200 74Z'/%3E%3Ccircle cx='200' cy='112' r='9'/%3E%3C/g%3E%3Cuse href='%23p' transform='rotate(30 200 200)'/%3E%3Cuse href='%23p' transform='rotate(60 200 200)'/%3E%3Cuse href='%23p' transform='rotate(90 200 200)'/%3E%3Cuse href='%23p' transform='rotate(120 200 200)'/%3E%3Cuse href='%23p' transform='rotate(150 200 200)'/%3E%3Cuse href='%23p' transform='rotate(180 200 200)'/%3E%3Cuse href='%23p' transform='rotate(210 200 200)'/%3E%3Cuse href='%23p' transform='rotate(240 200 200)'/%3E%3Cuse href='%23p' transform='rotate(270 200 200)'/%3E%3Cuse href='%23p' transform='rotate(300 200 200)'/%3E%3Cuse href='%23p' transform='rotate(330 200 200)'/%3E%3C/svg%3E") center / contain no-repeat;
}
```

On narrow screens there is no empty side, so push the window mostly off the edge and fade it:

```css
@media (max-width: 800px) { .fm-rose::before { width: 260px; right: -150px; opacity: .22; } .fm-rose { overflow-x: clip; } }
```

**Divider**, for places that already have a line or a clear gap:

```css
.fm-rule {
  height: 20px; border: 0; pointer-events: none;
  background: linear-gradient(90deg, transparent, #8d8672 20%, #e9e0c4 50%, #8d8672 80%, transparent);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 20' width='120' height='20' fill='none' stroke='%23000' stroke-width='1.3'%3E%3Cpath d='M60 2L68 10 60 18 52 10Z' fill='%23000'/%3E%3Cpath d='M49 10C40 2 30 3 28 9 27 14 34 15 35 11M71 10C80 2 90 3 92 9 93 14 86 15 85 11'/%3E%3C/svg%3E") center / 120px 20px no-repeat, linear-gradient(#000 0 0) left / calc(50% - 36px) 1px no-repeat, linear-gradient(#000 0 0) right / calc(50% - 36px) 1px no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 20' width='120' height='20' fill='none' stroke='%23000' stroke-width='1.3'%3E%3Cpath d='M60 2L68 10 60 18 52 10Z' fill='%23000'/%3E%3Cpath d='M49 10C40 2 30 3 28 9 27 14 34 15 35 11M71 10C80 2 90 3 92 9 93 14 86 15 85 11'/%3E%3C/svg%3E") center / 120px 20px no-repeat, linear-gradient(#000 0 0) left / calc(50% - 36px) 1px no-repeat, linear-gradient(#000 0 0) right / calc(50% - 36px) 1px no-repeat;
}
```

No skulls, dragons or swords unless asked. Those turn the page into a costume; carving that marks structure doesn't.

## Buttons

```css
.fm-btn {
  color: var(--fm-text); border: 1px solid transparent; border-radius: 0;
  background: linear-gradient(#2c313d, #181b22) padding-box, var(--fm-metal) border-box;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .12), 0 2px 6px rgb(0 0 0 / .6);
  transition: transform .15s ease-out, filter .15s ease-out;
}
.fm-btn-primary {                  /* heated metal */
  color: #1a0a04;
  background: linear-gradient(color-mix(in oklab, var(--fm-light) 75%, white), var(--fm-light)) padding-box, linear-gradient(#ffe9d6, color-mix(in oklab, var(--fm-light) 60%, black)) border-box; /* mixed metal stops look bent on a bright fill */
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .45), 0 0 22px -4px color-mix(in srgb, var(--fm-light) 70%, transparent);
}
@supports (corner-shape: bevel) { .fm-btn { border-radius: 8px; corner-shape: bevel; } }
@media (hover: hover) { .fm-btn:hover:not(:disabled) { filter: brightness(1.12); } }
.fm-btn:active:not(:disabled) { transform: translateY(1px); filter: brightness(.9); }
.fm-btn:focus-visible { outline: 2px solid var(--fm-text); outline-offset: 3px; }
.fm-btn:disabled { color: var(--fm-muted); background: #14161b; border-color: #34363c; box-shadow: none; cursor: not-allowed; }
```

Metal is heavy, so it brightens instead of floating up. If the light is a dark colour (deep violet, blood red), switch the primary label to parchment and measure it.

## Lettering

Gothic letters carry much of this style, but they are a typography change, so ask first or offer it in the plan. If approved:

- Use it on the page title, the logo and short card titles: a few words, 24px or more. Blackletter is close to unreadable in body text, buttons, prices and all-caps.
- Blackletter looks smaller than a sans at the same size. Raise the size 15–25%, set `letter-spacing: 0` and `font-weight: 400` if the font has one weight, then check that the title still wraps as before.
- Check that the font has every letter the page uses. Many blackletter fonts lack Turkish `ğ ş ı İ`, and the browser then silently mixes in another font. Test with "Işığı gören şövalye, İzmir'e ağır ağır döndü" and look at the screenshot. Checked on Google Fonts and complete for Turkish: Grenze Gotisch (most readable), Pirata One (bolder), Jacquard 24 (pixel-cut, most sci-fi). UnifrakturCook lacks `ğ ş ı İ`.
- Pair it with the project's existing body font. The clean sans is the "future" half.

Without a new font, engrave the existing heading (large text only; check contrast at the darkest stop). The extra padding keeps the dot of İ and the tails of g, y and ş from being cut off; set `--fm-title-gap` to the heading's original bottom margin (and restore any top margin it had) so nothing moves:

```css
.fm-engraved { background: linear-gradient(#f4eedc, #b9b095 60%, #e6dcc0); -webkit-background-clip: text; background-clip: text; color: transparent; padding-block: .15em; margin-block: -.15em calc(var(--fm-title-gap, 0px) - .15em); }
@media (forced-colors: active) { .fm-engraved { background: none; color: CanvasText; } }
```

## Light theme

The style is native to dark. For a light theme use parchment and pewter: page `#e9e4d6`, surface `#f4f0e5`, text `#1d1b16`, a darker metal gradient, no glow, and the light used as a solid colour. If the project has only a light theme, say in the plan that this style turns the page dark, or use this version.

## When it looks wrong

| Symptom | Fix |
|---|---|
| Fantasy game menu | Less ornament, cleaner spacing, thinner metal lines |
| Generic cyberpunk | Glow is doing all the work. Cut it to one element and bring back the metal edge |
| Metal looks like a grey gradient | Too few stops or too little contrast. Metal needs abrupt light-to-dark jumps |
| Muddy, everything black | Raise `--fm-steel-hi`, and separate page and surface further |
| Gold everywhere looks cheap | Desaturate it, and keep metal to 1px edges |
