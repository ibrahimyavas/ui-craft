# ui-craft

A Claude Code plugin with **one skill** for web interfaces: building, animating, adding effects, reviewing and finishing them. Say what you want in your own words, in English or Turkish, and it picks the right mode.

![Future medieval style on a pricing page](docs/future-medieval.png)

| Mode | Does | Try |
|---|---|---|
| **build** | Decision round with live previews (palette, fonts, radius) → short direction → plan and approval → builds from the kit → checks in a browser | "Kahve dükkânım için landing page yap" |
| **motion** | Animated heroes, page, scroll and enter/exit transitions on named presets; optional MP4 through the `video` skill | "Hero'ya animasyon ekle" |
| **effects** | Adds, repairs or swaps surface styles: button effects, glassmorphism, liquid glass, claymorphism, neumorphism, neubrutalism, future medieval, glow, grain. Also micro-interactions, hero, gallery, portfolio, page-transition, menu, CTA and footer patterns, perceived speed, mobile fixes and final polish | "Fiyat kartlarını cam yap" |
| **review** | Audit for generated-UI tells, scored UX critique (/40) and technical audit (/20), prioritised findings, launch checklist | "Bu sayfa canlıya hazır mı?" |
| **refine** | Scoped verbs on an existing screen: bolder, quieter, distill, typeset, layout, colorize, harden, clarify, adapt, onboard, delight, extract, tidy, polish | "Bu ekranı sadeleştir" |
| **extract** | Screenshot, photo or URL → design language → your own tokens and components | "Bu görseli sistemime uyarla" |
| **diagram** | Architecture, flow, sequence, timeline, quadrant and more as accessible inline SVG, with a checker | "Sipariş sürecinin akış şemasını çiz" |

Build and extract use the kit (React 19 + Tailwind 4). Effects, review, refine and diagram also work on plain HTML/CSS and other Tailwind or React projects.

## Install

From GitHub:

```
/plugin marketplace add ibrahimyavas/ui-craft
/plugin install ui-craft@ui-craft
```

From a local clone: `/plugin marketplace add <path-to-clone>`, then the same install line. Start it with `/ui-craft:ui-craft`, or just describe the task.

### Other assistants

`skills/ui-craft/` is self-contained, so any tool that reads `SKILL.md` folders can use it.

| Where | How |
|---|---|
| Codex | Copy or link `skills/ui-craft` to `~/.agents/skills/ui-craft`, or `.agents/skills/ui-craft` inside a project |
| Gemini CLI | `gemini skills install https://github.com/ibrahimyavas/ui-craft.git --path skills/ui-craft` |
| Google Antigravity | Copy `skills/ui-craft` to `.agents/skills/ui-craft` inside a project |
| ChatGPT | Run `node tools/package.mjs` and upload `dist/ui-craft-chatgpt.zip` (needs a plan with Skills) |
| Gemini app | Run `node tools/package.mjs` and upload `dist/ui-craft-gemini.zip`. Light version without the components, because the app doesn't accept TypeScript files |

### Upgrading from 0.x

Version 1.0 merges the six separate skills into one, so `/ui-craft:ui-build`, `/ui-craft:ui-motion` and the others no longer exist. Use `/ui-craft:ui-craft` and describe the task; the instructions themselves moved to `skills/ui-craft/<mode>/guide.md`. Existing projects and their `ui-plan.md` files keep working.

## What's inside

Everything the skill needs is in `skills/ui-craft/`:

```
kit/                     348 components (React 19, Tailwind 4, Radix, Phosphor) + tokens, theme engine, add script
  THIRD_PARTY_LICENSES.md
  src/lib/motion.ts      named motion presets (EASE, DUR, SPRING, TWEEN, FROM, stagger, reduce)
  src/hooks/use-view-transition.ts
  src/components/expressive/…   split-headline, gradient-texture-background, hero-motion.css (20 textures)
  src/components/ui/…           combobox, number-field, tag-input, tree
  src/components/dashboard/charts/…   bar-list, category-bar (ported from Tremor)
  src/components/sdk/…          rating, color-picker, date/time input, image-cropper, resizable, carousel, scroll-area
                                on UI SDK (beta, pinned 0.1.0-beta.24); build mode asks in the plan before using them
scripts/
  palette-to-theme.mjs   5-stop palette → contrast-checked kit theme (light + dark, optional radius)
  build-catalog.mjs      kit registry → skills/ui-craft/build/references/kit-catalog.md
  check-diagram.mjs      accessibility, budget, grid and banned-effect checks for diagram SVGs
  contrast.mjs           WCAG contrast of text on translucent layers over several backdrops
  serve.mjs              serves the preview pages on http://localhost:4319
SKILL.md                 picks the mode; shared rules
build/                 guide, references (anti-slop, tokens, components, kit catalog, …), palettes/, preview/
motion/                guide, references, preview/motion-preview.html
effects/               guide, references (glass, soft, brutal, medieval, light, buttons, micro, motion, showcase,
                       sections, feel, terms, kit-parts),
                       assets/motion.js, preview/effects-demo.html
review/                guide, references/launch.md
refine/                guide, references/verbs.md
extract/               guide
diagram/               guide, references, assets/ (template + diagram.css)
evals/                 test cases for the effects mode
```

`tools/package.mjs` builds the zips for ChatGPT and the Gemini app into `dist/`.

## Maintenance

- Added or removed a kit component: in `skills/ui-craft`, `node kit/scripts/registry.mjs && node kit/scripts/props-schema.mjs && node scripts/build-catalog.mjs` (props-schema needs the kit's dev dependencies installed). Start the file with a `// ui-craft: …` or `// Ported from …` line so the catalog describes it.
- Porting from another library: follow `skills/ui-craft/build/references/external-sources.md` (licence tiers and checklist) and update `skills/ui-craft/kit/THIRD_PARTY_LICENSES.md`.
- New palette: add it to `skills/ui-craft/build/palettes/user/*.json` (5 stops, dark → light, plus a texture name).
- Palettes in `gradients.json` were read from photos and are marked approximate; replace with exact hex when available.
- Preview kit components: `cd skills/ui-craft/kit && npm install && npm run dev`, then `#/frame/<id>`, or `#/smoke` to mount everything.

## Notes before sharing publicly

- About 150 kit defaults hotlink stock photos (tagged `demo-images` in the catalog); they are demo-only.
- Component names and default copy use fictional brands (Northwind, Halcyon, Orbit...). Keep it that way when adding components: no real product names or logos.

## Credits

Rules and patterns studied and rewritten in our own words (no text copied):

- [shadcn-ui/ui](https://github.com/shadcn-ui/ui) (MIT): token and component anatomy model
- [motiondivision/motion](https://github.com/motiondivision/motion) (MIT): animation API used by the recipes
- [emilkowalski/skills](https://github.com/emilkowalski/skills) (MIT): animation, choreography, performance and layout-shift rules
- [leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill) (MIT): anti-slop rules and browser verification loop
- [heydamir/unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0): the direction format, audit signs, nine passes and final checklist in `skills/ui-craft/build/references/anti-slop.md` are adapted from it
- [pbakaus/impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache-2.0): the craft floor in `anti-slop.md` §5, the refine verbs and the review scoring rubric are adapted from its guidance (rewritten, no files copied)
- [vercel-labs/ui](https://github.com/vercel-labs/ui) (UI SDK, Apache-2.0): `skills/ui-craft/kit/src/components/sdk/*` wrap its React components as a pinned dependency; the behaviour rules in `components.md` and the refine `tidy` verb are adapted from its skills
- [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) (MIT): geometry, connector, label and budget rules in `skills/ui-craft/diagram`
- Google AI Studio's guide "AI UI design: 8 ways to make vibe-coded apps look better": style extraction and decluttering ideas

Code ported or adapted from other projects is listed with its licence in `skills/ui-craft/kit/THIRD_PARTY_LICENSES.md` (Tremor, Apache-2.0; Origin UI / coss.com ui and shadcn/ui, MIT).
