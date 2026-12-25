# Buttons

A button effect is mostly its states. A pretty resting state with no press feedback feels broken.

## Hierarchy first

The effect goes on the **primary** button. Secondary gets a quieter version (outline or tint), and tertiary/ghost stays text. If all three get the full effect, users can't tell what to press. Destructive buttons keep their red meaning whatever the style.

## State contract

| State | What it must do |
|---|---|
| Rest | Clearly pressable; label at least 4.5:1 |
| Hover | One small change: lift 1–2px, or brighten, or stronger shadow. Inside `@media (hover: hover)`, or it sticks on after a tap on touch screens |
| Active | The opposite direction from hover: down, smaller, shadow closer. Fast, about 100ms |
| Focus-visible | `outline: 2px solid <ring colour>; outline-offset: 2px` |
| Disabled | Flat: no shadow, no hover, `cursor: not-allowed`; the label still legible |
| Loading | Same width as before; keeps its label for screen readers (`aria-busy`). Only if the button already has this state |

```css
.btn {
  position: relative;
  transition: transform .15s ease-out, filter .15s ease-out;
}
@media (hover: hover) { .btn:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(1.05); } }
.btn:active:not(:disabled) { transform: translateY(1px) scale(.98); transition-duration: .08s; }
.btn:focus-visible { outline: 2px solid var(--ring, currentColor); outline-offset: 2px; }
.btn:disabled, .btn[aria-disabled="true"] {
  /* muted fill + muted text; opacity alone makes white labels unreadable */
  background: color-mix(in srgb, currentColor 10%, transparent); color: var(--muted, GrayText);
  box-shadow: none; cursor: not-allowed;
}
@media (prefers-reduced-motion: reduce) { .btn, .btn:hover, .btn:active { transform: none !important; transition: none; } }
```

Don't use `filter` on a glass button that contains or sits around other glass; change its fill instead. Order matters: `:active` after `:hover`, or the press never shows.

Keep the target at least 24×24px, and about 44px high for touch. Keep text on one line.

## Recipes

**Solid with depth** — a safe default that suits most products:
```css
.btn-solid {
  background: linear-gradient(to bottom, color-mix(in oklab, var(--primary) 90%, white), var(--primary));
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .25), 0 1px 2px rgb(0 0 0 / .2), 0 4px 12px -2px color-mix(in srgb, var(--primary) 40%, transparent);
}
```
Check the label against the *lighter* gradient stop when the text is white.

**3D key** — playful, games and learning apps:
```css
.btn-3d { --edge: color-mix(in oklab, var(--primary) 70%, black); box-shadow: 0 4px 0 var(--edge); }
.btn-3d:active:not(:disabled) { transform: translateY(4px); box-shadow: 0 0 0 var(--edge); }
```
Travel equals edge height, so the base stays still.

**Glass** — secondary buttons over imagery: fill .2–.35, blur 8–10px, inset top highlight. See `glass.md`. For the primary action, a solid fill on the same page is usually clearer.

**Clay** — the button row in `soft.md`; press with `scale(.97)` and a shorter outer shadow.

**Neumorphic** — raised at rest, `--neu-in` while pressed or `[aria-pressed="true"]`. Primary keeps an accent fill.

**Brutalist** — the shadow collapses on press. See `brutal.md`.

**Future medieval** — forged metal that heats up on the primary action. See `medieval.md`.

**Shine sweep** — one primary button per page, on hover, once:
```css
.btn-shine { overflow: hidden; }
.btn-shine::after {
  content: ""; position: absolute; inset: 0; pointer-events: none; transform: translateX(-120%);
  background: linear-gradient(105deg, transparent 40%, rgb(255 255 255 / .35) 50%, transparent 60%);
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .btn-shine:hover::after { transform: translateX(120%); transition: transform .6s ease-out; }
}
```

**Gradient or glow border** — see `light.md`.

## Tailwind and component variants

Edit the shared `Button` and its variants; add a new variant (`glass`, `clay`) if the old look is still used elsewhere. Tailwind's `ring-*` is itself a box-shadow: it combines with `shadow-*` utilities but is overwritten by a hand-written `box-shadow`, so use `outline-*` for focus. Class names must appear whole in the source; `shadow-${size}` is never generated.
