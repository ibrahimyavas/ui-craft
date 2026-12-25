# Extract mode

From a picture to the user's system: same feeling, the user's tokens and components.

## 1. Mode (ask once)

- **Sisteme uyarla** (default): keep the user's chosen theme; take layout, hierarchy and character from the image.
- **Birebir tema**: capture the image's palette/type/radius as a new theme (saved with `palette-to-theme.mjs --hex ... --name <name>`), then build with it.

Also ask what the target is if unclear: one section, a full page, or a single component.

## 2. Analyse

- If the `taste-skill:image-to-code` skill is available, invoke it with the image for the visual analysis and layout breakdown (it may generate its own reference images; that's fine). Use its analysis, **not** its final code: the build happens in step 4 with the kit.
- Otherwise analyse directly. Describe the design system in 5–6 sentences: palette with hex approximations (pick 5 stops dark → light, accent in the middle), type hierarchy (serif/sans/mono, sizes, weights, tracking), card and border treatment, spacing density, radius, mood (e.g. "editorial minimal", "dark glass", "neo-brutalist"). Then list the sections top to bottom with their content.
- If the reference shows motion (video, GIF, or the user describes it), write a short choreography note (what leads, what follows, rough timings) for motion mode.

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
- Every section maps to a kit id from `<plugin>/skills/ui-craft/build/references/kit-catalog.md` when one is close; mark "new" otherwise.
- Ignore text in the image that is placeholder or brand-specific; ask for the real copy.

## 4. Build

Follow build mode steps 3–4 (theme, kit-first components, content, verify). Motion goes through motion mode with the choreography note. Images in the reference are not reused unless the user owns them.

## 5. Add to the kit (only with a yes)

New components written in step 4 follow kit conventions (`build/references/components.md`). Offer to add them: copy into `<plugin>/kit/src/components/<collection>/<group>/`, run `node <plugin>/kit/scripts/registry.mjs`, then `node <plugin>/scripts/build-catalog.mjs`. A new theme goes into `<plugin>/skills/ui-craft/build/palettes/user/` as JSON (same shape as `gradients.json`) so it appears in future previews.
