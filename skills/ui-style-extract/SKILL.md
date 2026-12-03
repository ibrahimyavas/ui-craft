---
name: ui-style-extract
description: Turn a screenshot, photo, mockup or website URL into the user's own system - extracts the design language (palette, type, radius, spacing, layout, motion cues), maps every value onto kit tokens and kit components instead of pixel-copying, and builds it in React + Tailwind; uses taste-skill image-to-code when installed. Can save the result as a new theme or add new components back to the kit. Use when the user shares an image or link and says make this, copy this style, adapt this to my system, image to code, screenshot to code. Turkish triggers - bu görseli koda çevir, ekran görüntüsünden yap, bunu sistemime uyarla, bu stili çıkar, bu tasarımı kopyala, fotoğraftan arayüz.
---

# ui-style-extract

From a picture to the user's system: same feeling, the user's tokens and components.

`<plugin>` = two folders above this skill's base directory.

## 1. Mode (ask once)

- **Sisteme uyarla** (default): keep the user's chosen theme; take layout, hierarchy and character from the image.
- **Birebir tema**: capture the image's palette/type/radius as a new theme (saved with `palette-to-theme.mjs --hex ... --name <name>`), then build with it.

Also ask what the target is if unclear: one section, a full page, or a single component.

## 2. Analyse

- If the `taste-skill:image-to-code` skill is available, invoke it with the image for the visual analysis and layout breakdown (it may generate its own reference images; that's fine). Use its analysis, **not** its final code: the build happens in step 4 with the kit.
- Otherwise analyse directly. Describe the design system in 5–6 sentences: palette with hex approximations (pick 5 stops dark → light, accent in the middle), type hierarchy (serif/sans/mono, sizes, weights, tracking), card and border treatment, spacing density, radius, mood (e.g. "editorial minimal", "dark glass", "neo-brutalist"). Then list the sections top to bottom with their content.
- If the reference shows motion (video, GIF, or the user describes it), write a short choreography note (what leads, what follows, rough timings) for ui-motion.

## 3. Map to the system

Make a table and show it before coding:

| Found in image | Value | Maps to | Note |
|---|---|---|---|
| Background | #F4F1EA | `canvas` | within ΔE ~3 of theme → use token |
| Accent | #D9480F | `primary` | theme primary is #C2410C → round to token? |
| Headline | serif, ~64px, tight | `font-serif` text-6xl tracking-[-0.02em] | |
| Card | 1px hairline, 12px radius | `surface` + `line`, radius multiplier 1.5 | |
| Section: pricing 3 tiers | — | `blocks/pricing/...` (kit id) | |

Rules:
- Every colour becomes a token. A value that is clearly off the current theme gets a question: round to the nearest token, or add a new token/theme? Never silently hardcode.
- Fonts map to the nearest family in `kit/src/lib/fonts.ts`; say when it is a substitute.
- Every section maps to a kit id from `<plugin>/skills/ui-build/references/kit-catalog.md` when one is close; mark "new" otherwise.
- Ignore text in the image that is placeholder or brand-specific; ask for the real copy.

## 4. Build

Follow ui-build steps 3–4 (theme, kit-first components, content, verify). Motion goes through ui-motion with the choreography note. Images in the reference are not reused unless the user owns them.

## 5. Add to the kit (only with a yes)

New components written in step 4 follow kit conventions (`ui-build/references/components.md`). Offer to add them: copy into `<plugin>/kit/src/components/<collection>/<group>/`, run `node <plugin>/kit/scripts/registry.mjs`, then `node <plugin>/scripts/build-catalog.mjs`. A new theme goes into `<plugin>/skills/ui-build/palettes/user/` as JSON (same shape as `gradients.json`) so it appears in future previews.
