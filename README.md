# ui-craft

A Claude Code plugin for building React + Tailwind interfaces on a personal component kit. Six skills:

| Skill | Does |
|---|---|
| `ui-build` | Per-site decision round with live previews (palette, fonts, radius, dashboard layout) → five-line direction → plan and approval → kit-first build with the anti-slop passes → browser verification |
| `ui-motion` | Animated heroes (text choreography, gradient/texture, media, product demo), page/route, scroll and enter/exit transitions on named presets, gated by motion intensity; optional MP4 via the `video` skill |
| `ui-review` | Audit for generated-UI tells (heavy / light / none), scored UX critique (/40) and technical audit (/20), P0–P3 findings, before/after screenshots |
| `ui-refine` | Scoped verbs on an existing screen: bolder, quieter, distill, typeset, layout, colorize, harden, clarify, adapt, onboard, delight, extract, tidy (code), polish |
| `ui-style-extract` | Screenshot/photo/URL → design language → mapped onto kit tokens and components (uses `taste-skill:image-to-code` when installed) |
| `ui-diagram` | Architecture, flow, sequence, timeline, quadrant and more as accessible inline SVG in the site's own tokens, with a geometry/budget checker |

## Install

From GitHub:

```
/plugin marketplace add ibrahimyavas/ui-craft
/plugin install ui-craft@ui-craft
```

From a local clone: `/plugin marketplace add <path-to-clone>`, then the same install line.

## What's inside

```
kit/                     348 components (React 19, Tailwind 4, Radix, Phosphor) + tokens, theme engine, add script
  THIRD_PARTY_LICENSES.md
  src/lib/motion.ts      named motion presets (EASE, DUR, SPRING, TWEEN, FROM, stagger, reduce)
  src/hooks/use-view-transition.ts
  src/components/expressive/…   split-headline, gradient-texture-background, hero-motion.css (20 textures)
  src/components/ui/…           combobox, number-field, tag-input, tree
  src/components/dashboard/charts/…   bar-list, category-bar (ported from Tremor)
  src/components/sdk/…          rating, color-picker, date/time input, image-cropper, resizable, carousel, scroll-area
                                on UI SDK (beta, pinned 0.1.0-beta.24); ui-build asks in the plan before using them
scripts/
  palette-to-theme.mjs   5-stop palette → contrast-checked kit theme (light + dark, optional radius)
  build-catalog.mjs      kit registry → skills/ui-build/references/kit-catalog.md
  check-diagram.mjs      accessibility, budget, grid and banned-effect checks for ui-diagram SVGs
  serve.mjs              serves the preview pages on http://localhost:4319
skills/
  ui-build/              SKILL.md, references/ (anti-slop, tokens, components, external-sources, …), palettes/, preview/
  ui-motion/             SKILL.md, references/, preview/motion-preview.html
  ui-review/             SKILL.md
  ui-style-extract/      SKILL.md
  ui-diagram/            SKILL.md, references/, assets/ (template + diagram.css)
  ui-refine/             SKILL.md, references/verbs.md
```

## Maintenance

- Added or removed a kit component: `node kit/scripts/registry.mjs && node kit/scripts/props-schema.mjs && node scripts/build-catalog.mjs` (props-schema needs the kit's dev dependencies installed). Start the file with a `// ui-craft: …` or `// Ported from …` line so the catalog describes it.
- Porting from another library: follow `skills/ui-build/references/external-sources.md` (licence tiers and checklist) and update `kit/THIRD_PARTY_LICENSES.md`.
- New palette: add it to `skills/ui-build/palettes/user/*.json` (5 stops, dark → light, plus a texture name).
- Palettes in `gradients.json` were read from photos and are marked approximate; replace with exact hex when available.
- Preview kit components: `cd kit && npm install && npm run dev`, then `#/frame/<id>`, or `#/smoke` to mount everything.

## Notes before sharing publicly

- About 150 kit defaults hotlink stock photos (tagged `demo-images` in the catalog); they are demo-only.
- Component names and default copy use fictional brands (Northwind, Halcyon, Orbit...). Keep it that way when adding components: no real product names or logos.

## Credits

Rules and patterns studied and rewritten in our own words (no text copied):

- [shadcn-ui/ui](https://github.com/shadcn-ui/ui) (MIT): token and component anatomy model
- [motiondivision/motion](https://github.com/motiondivision/motion) (MIT): animation API used by the recipes
- [emilkowalski/skills](https://github.com/emilkowalski/skills) (MIT): animation, choreography, performance and layout-shift rules
- [leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill) (MIT): anti-slop rules and browser verification loop
- [heydamir/unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0): the direction format, audit signs, nine passes and final checklist in `skills/ui-build/references/anti-slop.md` are adapted from it
- [pbakaus/impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache-2.0): the craft floor in `anti-slop.md` §5, the ui-refine verbs and the ui-review scoring rubric are adapted from its guidance (rewritten, no files copied)
- [vercel-labs/ui](https://github.com/vercel-labs/ui) (UI SDK, Apache-2.0): `kit/src/components/sdk/*` wrap its React components as a pinned dependency; the behaviour rules in `components.md` and the ui-refine `tidy` verb are adapted from its skills
- [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) (MIT): geometry, connector, label and budget rules in `skills/ui-diagram`
- Google AI Studio's guide "AI UI design: 8 ways to make vibe-coded apps look better": style extraction and decluttering ideas

Code ported or adapted from other projects is listed with its licence in `kit/THIRD_PARTY_LICENSES.md` (Tremor, Apache-2.0; Origin UI / coss.com ui and shadcn/ui, MIT).
