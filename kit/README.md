# Kit

My personal UI library, built with React 19, Tailwind CSS 4, Radix and Phosphor icons. Components live here as source files and get **copied** into projects (shadcn-style), so each project owns its copy.

It holds **333 components**. The core is warm-monochrome editorial. Everything else came over from my earlier MyUILibrary and was moved onto the kit's tokens: each one keeps its own character, but follows the theme (colors, dark mode, fonts, radius).

## Run the playground

```bash
npm install
npm run dev
```

| Page | What it shows |
|---|---|
| Components | Core primitives with hand-written demos |
| Elements | The old library's composite pieces: steppers, timelines, badges, toolbars, pickers, uploads |
| Blocks | Page sections: heroes, features, pricing, FAQ, footers, navigation, auth, contact, blog, e-commerce |
| Dashboard | Charts, tables, chat, files, kanban, calendars, layouts |
| Expressive | Glow buttons, text effects, animated backgrounds, loaders |
| Theme | The theme studio: accent, canvas, fonts, radius, plus CSS export |
| Inspector | Pick any component, edit its props with generated controls, preview at desktop, tablet and phone widths, copy the JSX |

Two more pages are available from the address bar but not linked in the navigation:

- `#/smoke` mounts every component and reports any that throw or render blank.
- `#/frame/<id>` renders one component on its own, which is what the width previews use.

## Add components to a project

```bash
npm run add -- button dialog --to ../my-app/src
npm run add -- blocks/heroes/tailark-dark-hero --to ../my-app/src
npm run add -- --list
```

- **Dependencies:** the script reads each file's imports, so everything a component needs comes along, and it prints the exact `npm i …` line.
- **Names:** you can use a short name when it's unique (`button`), or the full id (`elements/steppers/icon-step-progress-bar`).
- **Flags:** `--force` overwrites existing files and `--dry-run` previews the copy.

Once per project:

1. In your CSS, add `@import "tailwindcss";` and then `@import "./styles/tokens.css";`. If you exported a theme, add it after that.
2. Point the `@/*` alias at `src/*`.
3. Mount `<Toaster />` once, and wrap the app in `<TooltipProvider>`.

## Theming

`styles/tokens.css` defines every color, font and radius as a CSS variable, in light and dark sets. Dark mode is `data-theme="dark"` on `<html>`.

`lib/theme.ts` builds a theme from settings:

- **Accent:** 13 presets, or any custom color. Hover, text color and dark-mode shades are worked out for you.
- **Canvas tone:** 10 presets, or a custom hue and strength (OKLCH).
- **Fonts:** display, body and mono are chosen separately from 78 fonts in `lib/fonts.ts`. Google Fonts load only when picked, and 12 ready-made pairings are included.
- **Radius:** a scale from square to very round.

The studio's Export tab gives you the resulting CSS file. In an app, `useThemeSettings()` applies and saves the settings, and `THEME_BOOT_SCRIPT` restores them before first paint.

## Primitive options

The core components gained the old library's options:

| Component | New options |
|---|---|
| Button | `outline`, `soft`, `destructive` and `gradient` variants; `xs` and `xl` sizes; `shape`, `block`, `leftIcon`, `rightIcon` |
| Badge | sizes; violet, accent and outline tones; semantic aliases (`success`, `danger`…); `casing`, `pulse`, `onRemove` |
| Card | `muted`, `glass`, `flat`, `elevated` and `dashed` variants; `CardHeader variant="bar"`; collapsible cards |
| Input | `leftIcon`, `rightIcon`, `inputSize` |
| Switch, Progress | sizes; Progress also gets violet and gradient tones |
| Tabs | `pills` variant |
| Dialog | `size` from `sm` to `full`, plus a `<Modal>` shorthand |

## Scripts

| Script | What it does |
|---|---|
| `npm run add` | Copies components into a project |
| `npm run registry` | Rewrites `registry.json` (every item, its files and packages) |
| `npm run props` | Regenerates the inspector's prop schema from the TypeScript types (uses `ts5`, an alias for TypeScript 5) |
| `scripts/port/*` | The one-off converter that moved MyUILibrary onto kit tokens, with its unused-code fixer |

## Conventions

- Components forward refs, accept `className` (merged through `cn()`), use `cva` for variants and export their prop types.
- The core uses only kit tokens. Ported components keep their own chromatic accents but take neutrals, accent, radius and fonts from the theme.
- Motion respects `prefers-reduced-motion`. Canvas backgrounds pause when off-screen.
