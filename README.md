# ui-craft

A Claude Code plugin for building React + Tailwind interfaces on a personal component kit. Four skills:

| Skill | Does |
|---|---|
| `ui-build` | Decision round with live previews (palette, fonts, radius, dashboard layout) → plan and approval → kit-first build → browser verification |
| `ui-motion` | Animated heroes (text choreography, gradient/texture, media, product demo), page/route, scroll and enter/exit transitions on named presets; optional MP4 via the `video` skill |
| `ui-review` | Prioritised review against the system: tokens, a11y, motion rules, clutter, responsiveness, dark mode |
| `ui-style-extract` | Screenshot/photo/URL → design language → mapped onto kit tokens and components (uses `taste-skill:image-to-code` when installed) |

## Install

From GitHub:

```
/plugin marketplace add ibrahimyavas/ui-craft
/plugin install ui-craft@ui-craft
```

From a local clone: `/plugin marketplace add <path-to-clone>`, then the same install line.

## What's inside

```
kit/                     335 components (React 19, Tailwind 4, Radix, Phosphor) + tokens, theme engine, add script
  src/lib/motion.ts      named motion presets (EASE, DUR, SPRING, TWEEN, FROM, stagger, reduce)
  src/hooks/use-view-transition.ts
  src/components/expressive/text/split-headline.tsx
  src/components/expressive/backgrounds/gradient-texture-background.tsx
  src/components/expressive/hero-motion.css   hero keyframes + 20 textures
scripts/
  palette-to-theme.mjs   5-stop palette → contrast-checked kit theme (light + dark, optional radius)
  build-catalog.mjs      kit registry → skills/ui-build/references/kit-catalog.md
  serve.mjs              serves the preview pages on http://localhost:4319
skills/
  ui-build/              SKILL.md, references/, palettes/, preview/preview.html
  ui-motion/             SKILL.md, references/, preview/motion-preview.html
  ui-review/             SKILL.md
  ui-style-extract/      SKILL.md
```

## Maintenance

- Added or removed a kit component: `node kit/scripts/registry.mjs && node kit/scripts/props-schema.mjs && node scripts/build-catalog.mjs` (props-schema needs the kit's dev dependencies installed).
- New palette: add it to `skills/ui-build/palettes/user/*.json` (5 stops, dark → light, plus a texture name).
- Palettes in `gradients.json` were read from photos and are marked approximate; replace with exact hex when available.
- Preview kit components: `cd kit && npm install && npm run dev`, then `#/frame/<id>`.

## Notes before sharing publicly

- About 150 kit defaults hotlink stock photos (tagged `demo-images` in the catalog); they are demo-only.
- Component names and default copy use fictional brands (Northwind, Halcyon, Orbit...). Keep it that way when adding components: no real product names or logos.

## Credits

Principles were studied and rewritten in our own words from these MIT-licensed projects; no text or code is copied from them:

- [shadcn-ui/ui](https://github.com/shadcn-ui/ui): token and component anatomy model
- [motiondivision/motion](https://github.com/motiondivision/motion): animation API used by the recipes
- [emilkowalski/skills](https://github.com/emilkowalski/skills): animation, choreography, performance and layout-shift rules
- [leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill): anti-slop rules and browser verification loop
- Google AI Studio's guide "AI UI design: 8 ways to make vibe-coded apps look better": style extraction and decluttering ideas
