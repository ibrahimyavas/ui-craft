# Components

## Kit first

1. Search `kit-catalog.md` for the noun you need. Prefer `ui/*` primitives, then `elements/*`, then whole `blocks/*` or `dashboard/*` sections.
2. Preview before choosing when several fit: in the kit folder run `npm install` once, then `npm run dev` and open `#/frame/<id>` (one component) or the Inspector page (props + widths).
3. Copy: `node <plugin>/kit/scripts/add.mjs <id...> --to <project>/src [--dry-run] [--force]`. It brings the base files (`lib/utils.ts`, `styles/tokens.css`, `hooks/use-reveal.ts`) and prints the exact `npm i ...` line. Run that line.
4. Once per project:
   - Tailwind 4 for the bundler (not in the add script's npm line): Vite → `npm i @tailwindcss/vite` and add `tailwindcss()` to `plugins`; Next.js → `npm i @tailwindcss/postcss` in `postcss.config.mjs`.
   - `@/*` alias → `src/*`: `"paths": { "@/*": ["./src/*"] }` in the tsconfig that includes `src` (Vite templates: `tsconfig.app.json`) and `resolve.alias` in `vite.config.ts`.
   - Entry CSS order: `@import "tailwindcss"; @import "./styles/tokens.css"; @import "./styles/theme.css"; @import "./styles/motion.css";`
   - Mount `<Toaster />` if you use toasts; wrap in `<TooltipProvider>` if you use tooltips.
5. Fill props with the project's real copy and assets. Items tagged `demo-images` ship stock-photo URLs in their defaults: always pass real images (or a neutral `surface-muted` block with the intended aspect ratio) before calling the work done.

## Writing a new component (only when nothing in the catalog fits)

Follow kit conventions so it can be added back to the kit:

- File in `src/components/<collection>/<group>/<kebab-name>.tsx`; named export in PascalCase; export its `Props` type.
- `React.forwardRef`, accept `className`, merge with `cn()` from `@/lib/utils`.
- Variants with `cva`; sizes `sm | md | lg` (add `xs`/`xl` only if needed).
- Only kit tokens (no raw hex outside `expressive/*`), icons from `@/lib/icons` (Phosphor).
- Radix for anything with focus management (dialog, popover, menu, select, tabs, tooltip). Never hand-roll focus traps.
- Motion respects `prefers-reduced-motion`; canvases pause off-screen (IntersectionObserver).
- Realistic default props so it renders alone in the playground.
- Wrapping a UI SDK component: never re-export the SDK root under the file's own PascalCase name (the playground renders that name as the main component); export it as `<Name>Root` and the styled composition under its own name.

## Behaviour rules (adapted from the UI SDK `ui-sdk` skill, vercel-labs/ui, Apache-2.0)

- **Never hand-roll a widget role.** If a kit, Radix or UI SDK component exists for a listbox, menu, dialog, combobox, tabs, slider, tree…, use it instead of writing `role="…"` and key handling yourself.
- **Name every control**: a visible label (preferred) or `aria-label`. Icon-only buttons always get `aria-label`. Agents and screen readers find controls by these names.
- **Contrast**: text 4.5:1; control edges, focus rings and selected/state fills 3:1 against what's next to them.
- **Key lists by a stable id or value**, never by array index (reordering and removal break focus and state otherwise).
- **State in the DOM**: style states through `data-*` / `aria-*` attributes (`data-[state=open]:`, `aria-selected:`, `data-[selected]:`) rather than duplicating them in React state and conditional classes.
- **Value API**: `defaultValue` for uncontrolled, `value` + `onValueChange` for controlled; don't mix both on one instance.
- **Import narrowly**: per-component entries (`@ui-sdk/react/select`, `@/components/ui/button`), never a library's internals.

Adding it back to the kit (only with the user's OK): copy the file into `<plugin>/kit/src/components/...`, run `node <plugin>/kit/scripts/registry.mjs`, then `node <plugin>/scripts/build-catalog.mjs`. If the user keeps a separate kit repo, offer to copy it there too (ask for its path).

## Interaction details (apply everywhere)

- Buttons: `active:scale-[0.97]` (kit buttons already do 0.98), visible `focus-visible` ring, disabled at 45% opacity, loading keeps the width (spinner replaces icon, not label).
- Popovers/menus/tooltips scale from their trigger (`origin-[var(--radix-popover-content-transform-origin)]`); dialogs stay centered.
- Hover effects only under `@media (hover: hover) and (pointer: fine)`.
- Inputs: label above, helper/error text below with reserved space (no layout jump when an error appears).
- Tables: `tabular-nums`, right-align numbers, sticky header, row hover on `surface-hover`.
- Empty, loading and error states for every data view. Skeletons match the final layout's size (`expressive/skeletons/*`).
- Timestamps: relative under a week, absolute after. Pluralise with `Intl.PluralRules`. Turkish copy: watch `İ/ı` casing (`toLocaleUpperCase("tr")`).
- Avatars and icons in flex rows: `shrink-0`.
