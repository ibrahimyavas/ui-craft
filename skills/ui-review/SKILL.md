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

Also check the craft floor (`anti-slop.md` §5): banned structure tells, typography floor, colour on coloured surfaces, states, themed browser surfaces, copy, resilience.

## 5. Score (so reviews are comparable over time)

Rubric adapted from pbakaus/impeccable (Apache-2.0).

**UX critique: Nielsen's 10 heuristics, 0–4 each (max 40).** Visibility of status · match with the real world · user control and freedom · consistency and standards · error prevention · recognition over recall · flexibility and efficiency · aesthetic and minimalist design · error recognition and recovery · help and documentation. On marketing pages, heuristics that cannot apply (usually efficiency and help) are n/a and the total is renormalised to 40.
Bands: 36–40 excellent · 28–35 good · 20–27 acceptable · 12–19 poor · 0–11 critical.

**Cognitive load**: count failures among single focus, chunking, grouping, visual hierarchy, one thing at a time, few choices, working memory, progressive disclosure. 0–1 low, 2–3 moderate, 4+ high. More than 4 items to hold in mind at once is borderline; 8+ is overload.

**Technical audit: 5 dimensions, 0–4 each (max 20).** Implementation integrity (start here) · accessibility · performance · theming (tokens, light/dark) · responsive. Bands: 18–20 excellent · 14–17 good · 10–13 acceptable · 6–9 poor · 0–5 critical. Thresholds: text 4.5:1 (3:1 large, 7:1 AAA), touch targets 44px (24px WCAG minimum), reduced motion has an intentional alternative.

Optional: with the user's OK, run impeccable's deterministic detector as an extra signal (`DO_NOT_TRACK=1 npx impeccable detect <path|url> --json`; it downloads a binary). Verify each hit before reporting it.

## 6. Report

Lead with the mode, the two scores with their bands, and, for Heavy, the proposed direction. Then list findings, each with an id (F1, F2…, never bundled), most severe first. Each item: where (file:line or page + element), what is wrong, the impact, the concrete fix (kit id, token, preset, exact value), and which ui-refine verb would carry it (e.g. harden, clarify, layout).

- **P0 blocking**: prevents completing a task (errors, unusable at a width, keyboard trap, body text below contrast). Fix now.
- **P1 major**: significant difficulty or a WCAG AA failure; off-system colours/type that break the theme. Fix before release.
- **P2 minor**: a workaround exists; generated tells from step 4; inconsistent components or motion off-preset. Next pass.
- **P3 polish**: spacing rhythm, alignment, tabular numbers, small motion details. If time; keep these few.

End with a short "keep" list (what already works) and ask which findings to fix (for Heavy, also ask to approve the direction). Fix only on a yes: P0 → P3, using the matching ui-refine verbs (pass by pass in the §3 order for a Heavy restyle). After fixing, re-run step 2 for the touched pages, take "after" screenshots at the same sizes next to the "before" ones, re-score, and finish with the §4 final checklist.
