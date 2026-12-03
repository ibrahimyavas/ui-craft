---
name: ui-review
description: Review an existing React/Tailwind UI against the ui-craft system and return a prioritised fix list - token consistency (kit tokens, no stray hex), accessibility (contrast, focus, keyboard, labels), motion rules (purpose, timing, transform/opacity only, reduced motion, layout shift), clutter and generated-UI tells (useless chips, nested cards, placeholder images and copy), responsiveness and dark mode. Checks in a real browser, not only by reading code. Use when the user asks to review, audit, critique, polish, clean up or "make this look less AI-generated". Turkish triggers - arayüzü incele, UI incele, tasarımı gözden geçir, denetle, sadeleştir, temizle, neden kötü görünüyor, düzelt.
---

# ui-review

Find what is wrong, rank it, offer to fix. Don't rewrite unasked.

`<plugin>` = two folders above this skill's base directory. Standards come from `<plugin>/skills/ui-build/references/` (tokens, components, anti-slop, dashboards) and `<plugin>/skills/ui-motion/references/motion-presets.md`.

## 1. Scope

Ask (or infer) which pages/components, and whether the project already uses the kit tokens. If it does not, the review measures against the tokens' roles, and the top recommendation is adopting them.

## 2. Look at it running

Start the dev server, open the pages in the browser pane, and **take "before" screenshots** of each page at 1440px and 375px (light and dark) so the report can show before/after. For a live site with no code, review the URL in the browser pane the same way. For each page check:

- Light and dark (`data-theme="dark"` on `<html>`); 375px, 768px, 1440px; horizontal scroll.
- Keyboard pass: tab order, visible focus, Esc closes overlays, focus returns to the trigger.
- Reduced motion emulated: what still moves?
- Cold reload: layout shift, late fonts, images without dimensions, hero headline paint time.
- Console errors and warnings.

## 3. Read the code for what the screen can't show

Search, don't skim:
- Raw colours outside `expressive/*`: `#[0-9a-fA-F]{3,8}`, `rgb(`, Tailwind palette classes (`bg-blue-500`, `text-gray-*`) → should be kit tokens.
- Ad-hoc radius/shadow/size: `rounded-[`, `shadow-[`, `text-[`.
- Motion: `transition-all`, `transition: all`, `ease-in` on UI, animating `width/height/top/left`, `scale(0)`, durations not from `lib/motion.ts`, missing reduced-motion handling, `setState` inside scroll/animation callbacks, canvases without off-screen pause.
- A11y: images without `alt`, icon buttons without `aria-label`, inputs without labels, click handlers on `div`.
- Content: stock-photo URLs (`unsplash`, `picsum`), "Lorem", fake names/logos/addresses.
- Components re-implemented that exist in the kit (check `kit-catalog.md`).

## 4. Audit for generated tells and pick a mode

Go through every sign in `anti-slop.md` §2 (surfaces/colour, type, icons, spacing, copy, components, landing/hero, visuals, motion), one line per sign found with its location. Then choose the mode it describes:

- **Heavy**: signs across colour, type, icons and copy → the fix is a restyle: write a five-line direction (§1) and run the nine passes (§3).
- **Light**: a few signs on an otherwise designed UI → fix only those; keep brand, palette, type and layout.
- **None**: say so plainly; offer at most three refinements with exact values.

## 5. Report

Lead with the mode and, for Heavy, the proposed direction. Then group findings by severity, most severe first. Each item: where (file:line or page + element), what is wrong, why it matters, the concrete fix (kit id, token, preset, exact value).

1. **Broken**: errors, unusable at a width, keyboard trap, contrast fail on body text, layout shift on load.
2. **Inconsistent**: off-system colours/radius/type, duplicate components, motion off-preset.
3. **Generated tells**: the audit lines from step 4.
4. **Polish**: spacing rhythm, alignment, tabular numbers, small motion improvements.

End with a short "keep" list (what already works) and ask which groups to fix (for Heavy, also ask to approve the direction). Fix only on a yes, pass by pass in the §3 order. After fixing, re-run step 2 for the touched pages, take "after" screenshots at the same sizes, show them next to the "before" ones, and finish with the §4 final checklist.
