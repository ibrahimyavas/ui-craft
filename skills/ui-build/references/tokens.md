# Tokens

The kit's `styles/tokens.css` is the single source of truth. Never invent a parallel set (`--background`, `--brand-500`...). Components only use these names, through Tailwind utilities (`bg-canvas`, `text-fg-muted`, `border-line`, `bg-primary text-primary-fg`).

## Color roles

| Token | Role | Rule |
|---|---|---|
| `canvas`, `canvas-subtle` | Page background, recessed bands | Nearly neutral. Colour lives in primary, charts and gradients, not here. |
| `surface`, `surface-muted`, `surface-hover` | Cards, inputs, menus; their hover | One step off canvas. No card-on-card-on-card. |
| `fg` | Headlines, key numbers | ≥ 7:1 on canvas (script enforces 12). |
| `fg-body` | Paragraphs | ≥ 7:1. |
| `fg-muted` | Secondary text, captions | ≥ 4.5:1. |
| `fg-subtle` | Placeholders, disabled, meta | ≥ 3:1; never for content the user must read. |
| `line`, `line-strong` | Hairlines, input borders | Prefer a soft shadow (`shadow-soft`) to a border on floating surfaces. |
| `primary`, `primary-hover`, `primary-fg` | The one main action per screen, focus ring, selection | ≥ 3:1 on canvas; label ≥ 4.5:1 on it. |
| `inverse*` | A dark slab that stays dark in both themes | Use for one contrast band per page at most. |
| `tint-{red,blue,green,yellow,violet}` / `ink-*` | Status backgrounds / status text | Status only, never decoration. |
| `chart-1..5`, `chart-ink` | Data series; single-series charts use `chart-ink` | Keep series order; don't recolour per chart. |
| `ring`, `overlay` | Focus ring, modal scrim | Always visible focus (`focus-visible:ring-2 ring-ring`). |

Dark mode is `data-theme="dark"` on `<html>`, not the OS media query. The `dark:` variant follows that attribute.

## Turning a palette into a theme

```bash
node <plugin>/scripts/palette-to-theme.mjs --list
node <plugin>/scripts/palette-to-theme.mjs <slug> --default > src/styles/theme.css
node <plugin>/scripts/palette-to-theme.mjs --hex "#..,#..,#..,#..,#.." --name brand --default > src/styles/theme.css
```

- Import order: `@import "tailwindcss"; @import "./styles/tokens.css"; @import "./styles/theme.css";`.
- Every generated block carries a contrast comment. If the user hand-edits a value, re-check those four numbers.
- `--gradient-<slug>` holds the original 5-stop gradient for hero/backgrounds; `--texture-<slug>` names its texture (CSS in `ui-motion/references/textures.md`).
- Palettes in `palettes/user/gradients.json` are marked `approximate` (read from photos). Say so when you use one, and swap in exact hex if the user gives it.
- Multiple palettes in one app: generate with `all` (scoped by `data-palette="<slug>"`) and switch the attribute on `<html>`.

## Type

- Three roles: `font-sans` (body, `--font-body`), `font-serif` (display, `--font-display`), `font-mono` (code, numbers in tables).
- The 78 available families are `FONTS` in `kit/src/lib/fonts.ts`; 12 ready pairings are `FONT_PAIRINGS` in `kit/src/lib/theme.ts`. Choose from there; `applyTheme()` / `useThemeSettings()` load the Google Fonts files, or install `@fontsource-variable/<family>` for self-hosting.
- Scale: 12 / 13 / 14 / 15 (body) / 17 / 20 / 24 / 30 / 38 / 48 / 64. Large headings get `tracking-[-0.02em]` and `leading-[1.05]`; body `leading-relaxed`, max `65ch`.
- Numbers that change or align get `tabular-nums`.

## Radius

The kit scales `--radius-sm/md/lg/xl/2xl` (0.25 / 0.375 / 0.5 / 0.75 / 1rem) by one multiplier: 0 = square, 1 = default, 2 = very round. Kit buttons and inputs use `rounded-md`, menus `rounded-lg`, cards and dialogs `rounded-xl`, badges `rounded-full`. The preview's labels are the button/input radius, so they map to multipliers: Keskin 0px → 0, Hafif 4px → 0.667 (cards 8px), Dengeli 8px → 1.333 (cards 16px), Yumuşak 12px → 2 (cards 24px), Çok yumuşak 16px → 2.667 plus `shape="pill"` buttons. Emit them with `palette-to-theme.mjs ... --radius 1.5`, or `ThemeSettings.radius` in `lib/theme.ts`. Never ad-hoc `rounded-[13px]`. Nested radius = outer radius − padding. Pills (`rounded-full`) only for buttons, badges and chips, and only if the chosen scale allows it.

## Spacing and elevation

- 4px grid. Section padding 96–128px desktop, 64px mobile. Card padding 16–24px.
- Elevation: `shadow-soft` for resting cards, `shadow-overlay` for menus/dialogs. No coloured glows outside `expressive/*`.
