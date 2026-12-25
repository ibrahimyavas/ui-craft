# Neubrutalism

What makes it read: solid flat colour, a thick dark border, and a hard offset shadow with zero blur. No gradients, no translucency, no soft shadows.

```css
:root {
  --nb-ink: #111;
  --nb-border: 2px solid var(--nb-ink);
  --nb-shadow: 4px 4px 0 var(--nb-ink);
}
.nb {
  background: var(--nb-fill, #fff);
  border: var(--nb-border);
  border-radius: 6px;               /* 0–12px, one value across the page */
  box-shadow: var(--nb-shadow);
}
.nb-btn { transition: transform .1s, box-shadow .1s; }
.nb-btn:hover  { transform: translate(2px, 2px); box-shadow: 2px 2px 0 var(--nb-ink); }
.nb-btn:active { transform: translate(4px, 4px); box-shadow: 0 0 0 var(--nb-ink); }
```

The element moves by exactly the amount the shadow shrinks, so the shadow stays put and the button seems to be pushed into it. If the numbers differ, the illusion breaks. (These shadows have no blur, so animating them is cheap.)

- **Colour.** Two or three strong fills from the brand palette, plus white and ink. If the brand is muted, raise its saturation only for fills and say so.
- **Shadow size** follows element size: 3–4px on buttons, 6–8px on cards. One direction everywhere.
- **Text** is ink on bright fills. White on yellow, lime or cyan fails contrast.
- **Focus.** A dark outline disappears against a dark border, so use `outline: 3px solid <accent>; outline-offset: 3px`.
- **Space.** Borders and shadows take room. With `box-sizing: border-box` a thicker border eats into the padding, so check tight buttons, and leave a gap at least twice the shadow offset. On phones, make sure the shadow doesn't cause sideways scrolling.
- **Dark mode.** Black shadows vanish on a dark page. Either keep the fills bright and use a light ink (`#f5f5f5`) for borders and shadows, or use an accent colour for the shadow. When ink turns light, text on bright fills must stay dark, so give text its own variable.

**When it looks wrong**: usually a leftover blurred shadow or grey border, mixed radii, or loud colours on every element. Keep large areas quiet and spend the colour on actions and key cards.
