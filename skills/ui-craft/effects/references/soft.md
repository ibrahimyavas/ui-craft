# Claymorphism and neumorphism

They get confused. **Clay** is a coloured, puffy object sitting on the page. **Neumorphism** is the page itself, pushed out or pressed in, in one colour.

## Claymorphism

What makes it read as clay: an opaque matte tinted fill, large radii, two inner shadows that round the form (light at the top left, darker at the bottom right), and a soft outer shadow tinted with the surface's own hue.

```css
.clay {
  --clay: #c9bcff;                                  /* a tint from the palette */
  --clay-deep: color-mix(in oklab, var(--clay) 55%, #1e1b4b);
  background: var(--clay);
  border: 0;                                        /* any border, even transparent, leaves a line outside the inner shadows */
  border-radius: 28px;
  box-shadow:
    inset 6px 6px 12px rgb(255 255 255 / .55),
    inset -6px -6px 12px color-mix(in srgb, var(--clay-deep) 30%, transparent),
    0 16px 32px -8px color-mix(in srgb, var(--clay-deep) 40%, transparent);
}
@media (forced-colors: active) { .clay { border: 1px solid; } }
```

If the original had a border, add its width to the padding so nothing moves.

Set only `--clay` per card or button to get a family of colours. Because the other shadows are computed from it on the same element, they follow.

**Scale with size.** Inner shadows that suit a card swallow a small button:

| Element | Radius | Inner offset / blur | Outer |
|---|---|---|---|
| Card | 24–36px | 6px / 12px | 0 16px 32px -8px |
| Button, input | 16–20px, or full | 3px / 6px | 0 6px 14px -4px |
| Chip, icon badge | 12–14px, or full | 2px / 4px | 0 3px 8px -2px |

- Text is usually a very dark version of the hue. White text on a pastel fails contrast.
- Nested radii: inner radius = outer radius minus padding, with a minimum of about 10px.
- Pressed: shrink the outer shadow, strengthen the inner dark shadow, `transform: scale(.97)`.
- Inputs look better pressed in: inner shadows only, reversed.
- Dark mode: a mid-dark saturated fill (lightness around 30–40%), white inner highlight down to .12–.2, near-black outer shadow. Pastels at full brightness glare on a dark page.

**When it looks wrong**

| Symptom | Cause and fix |
|---|---|
| Looks like an ordinary card with a shadow | Inner shadows missing or under .3, or a white fill. White highlights can't show on white, so tint the fill |
| Dirty, grey | Neutral black shadow. Tint it |
| Plastic, glossy | Highlight too sharp. Raise its blur and drop any gradient shine |
| Shadow cut off | A parent has `overflow: hidden`. Add padding to it, or move the clipping elsewhere |
| Cramped | Shadows overlap neighbours. Reduce outer blur before changing the gap |

## Neumorphism

What makes it read: the surface has exactly the page's colour, a light shadow at the top left and a dark one at the bottom right.

```css
:root {
  --neu: #e6eaf0;                                   /* page AND surface */
  --neu-light: #ffffff;
  --neu-dark: #bcc4d0;
  --neu-out: 6px 6px 14px var(--neu-dark), -6px -6px 14px var(--neu-light);
  --neu-in: inset 4px 4px 9px var(--neu-dark), inset -4px -4px 9px var(--neu-light);
}
.dark { --neu: #262a33; --neu-light: #333947; --neu-dark: #181b21; }
body { background: var(--neu); }
.neu     { background: var(--neu); border: 0; border-radius: 18px; box-shadow: var(--neu-out); }
.neu-in  { background: var(--neu); border: 0; border-radius: 14px; box-shadow: var(--neu-in); }
@media (forced-colors: active) { .neu, .neu-in { border: 1px solid; } }
```

If dark mode is set on an element other than `:root`, redeclare `--neu-out` and `--neu-in` there too: a variable built from other variables is resolved where it is declared.

Meaning comes from depth, so keep it consistent: **raised** = can be pressed, **sunken** = holds a value or is currently on (inputs, tracks, the selected tab).

This style has the weakest usability, because edges are barely visible. Compensate:
- Text and icons at full contrast; never low-contrast grey on grey.
- Inputs, checkboxes and toggles need an edge of at least 3:1 against the page, or another clear marker: a `1px` border in a darker neutral, a filled accent when on.
- One solid accent-coloured main button per view. If every button is page-coloured, the main action disappears.
- "On" is never shown by depth alone; add the accent colour, an icon or text.

Pure white or black pages can't work: one of the two shadows has nowhere to go. Shift the page a little first, and mention it in the plan because it changes the background.
