# External sources (when the kit has no match)

Order of preference: **kit → Tier A → Tier B → write it yourself**. Never copy from Tier C into the kit. Licences were checked against each repository's LICENSE file on 2026-12-03; re-check before porting if much time has passed.

## Tier A: React + Tailwind, permissive licence, port into the kit

| Source | Licence | Good for | Slop risk | Notes |
|---|---|---|---|---|
| [shadcn/ui](https://github.com/shadcn-ui/ui) | MIT | Primitives, forms, data table patterns | Low | Same anatomy as the kit (Radix + cva + `cn`). |
| [coss.com ui / Origin UI](https://github.com/origin-space/originui) (`apps/origin` legacy, `packages/ui`) | MIT | Input variants, steppers, timelines, trees, file upload, event calendar | Low | Some parts need `react-aria` or `@headless-tree`; prefer kit-only rewrites like `ui/number-field`, `ui/tree`. |
| [Tremor](https://github.com/tremorlabs/tremor) | Apache-2.0 | Dashboard pieces: BarList, CategoryBar, Tracker, ProgressCircle, Spark charts | Low | Recharts-based like the kit. Apache: keep the licence notice and state changes (see `kit/THIRD_PARTY_LICENSES.md`). |
| [Magic UI](https://github.com/magicuidesign/magicui) | MIT | Animated text, marquees, number tickers | **High** | Most pieces are glow/beam/shimmer effects banned by `anti-slop.md`. Take only restrained ones (number ticker, simple marquee for real logos). |
| [Radix Primitives](https://github.com/radix-ui/primitives) | MIT | Any focus-managed widget | n/a | Already the kit's base. |

## Tier B: permissive, but HTML or per-component licensing; port with care

| Source | Licence | Good for | Slop risk | Notes |
|---|---|---|---|---|
| [HyperUI](https://github.com/markmead/hyperui) | MIT | Marketing sections, application UI snippets | Low–medium | HTML + Tailwind: convert to React, replace colours with tokens. |
| [Meraki UI](https://github.com/merakiuilabs/merakiui) | MIT | Sections, cards, forms | Medium | HTML + Tailwind. |
| [TailBlocks](https://github.com/mertJF/tailblocks) | MIT | Classic landing sections | Medium | Dated look; use for structure only. |
| [Flowbite](https://github.com/themesberg/flowbite) | MIT | Broad component set | Medium | Interactivity comes from Flowbite's JS; port markup only, rebuild behaviour on Radix. |
| [Uiverse](https://github.com/uiverse-io/galaxy) | MIT | CSS-only buttons, loaders, toggles | **High** | Mostly decorative effects. |
| [21st.dev](https://21st.dev) | Platform MIT; **each component carries its author's licence** | Community React components | Varies | Check the licence on the component page before porting. |

## Tier C: do not copy into the kit

| Source | Why |
|---|---|
| Float UI | Licence allows use in end products but forbids redistributing components or derivatives on their own, in kits or starter templates. A ui-craft site may use it; the kit may not contain it. |
| Aceternity UI (free and Pro) | Pro licence forbids redistribution; free-tier terms are not a standard open-source licence. Use only in a user's own site if they accept the terms. |
| Paid kits (Tailwind Plus/UI, Untitled UI, HeroUI Pro, MUI Pro, Origin/Shadcn Pro, Magic UI Pro, Flowbite Pro, TailGrids Pro, Chakra Pro, Mantine Pro…) | Licensed per buyer; never redistributable. |

## Not a fit for the kit (different stack)

MUI / Joy UI, Mantine, Chakra UI, Ant Design, Blueprint, KendoReact (own styling systems); Park UI (Ark + Panda CSS); DaisyUI (class-based theme framework that conflicts with kit tokens); Headless UI (fine library, but the kit standardises on Radix).

## Porting checklist

1. **Licence**: open the source's LICENSE (or component page) and confirm Tier A/B. Record it.
2. **Header comment** on the new file, first line, so the catalog picks it up:
   - `// Ported from <Lib> <component/version> (<licence>, <repo url>) onto kit tokens.` plus one line of what changed; or
   - `// ui-craft: <what it is>. Written for the kit after the <pattern> in <Lib> (<licence>) …` when you rewrote it rather than copied code.
3. **Kit conventions**: `forwardRef`, `className` via `cn()`, `cva` variants, kit tokens only (no `gray-*`/`blue-*`, no hex), Phosphor icons, `tabular-nums` for numbers, realistic Turkish-friendly defaults so it renders alone.
4. **Anti-slop pass**: remove glows, gradients, `transition-all`, width/height animation (use transform), bouncy springs, decorative icons; run the §2 signs on it.
5. **Accessibility**: Radix for focus management; correct roles (`combobox`, `spinbutton`, `tree`, `meter`…); keyboard support; visible focus.
6. **Add**: put it in `kit/src/components/<collection>/<group>/`, then `node kit/scripts/registry.mjs`, `node kit/scripts/props-schema.mjs`, `node scripts/build-catalog.mjs`.
7. **Notices**: Apache-2.0 sources → add an entry to `kit/THIRD_PARTY_LICENSES.md`; MIT sources → add the copyright line there too.
8. **Verify**: type-check the kit, open `#/frame/<id>` and `#/smoke` in the kit playground, try the keyboard.
