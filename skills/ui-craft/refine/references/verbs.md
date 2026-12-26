# Verbs: procedure, numbers, must-nots

Adapted from pbakaus/impeccable (Apache-2.0), rewritten for ui-craft's kit, tokens and per-site decisions.

## bolder
- **Find the gap**: what do neighbouring sections do that this one doesn't (display type at full size, the site's signature, a real visual, density)?
- **One decisive move** in the site's existing vocabulary (e.g. display face at the hero size, the World's image, the chosen texture), then quiet everything around it so the move reads.
- **Skeleton test**: remove the copy; the structure alone should still say what the section is.
- Must not: add colours/fonts/radii/shadows the site doesn't own (ask first); invent claims; reach for effects by default; use decorative photos instead of evidence.

## quieter
- List the intensity sources: saturation, contrast extremes, weight, motion, element count, scale.
- Decide the few things that stay bold; everything else recedes.
- Numbers: saturation to ~70–85% (regenerate the theme with adjusted stops rather than hand-editing tokens); accent on ~10% of the surface; weights 900→600, 700→500; motion distance 10–20px, `EASE.out`, no bounce.
- Must not: collapse into grey-on-white; remove all colour or personality; lose affordances; make everything small and light.

## distill
- Name the single primary goal of the screen and the elements it needs.
- Consolidate duplicates, move secondary items behind progressive disclosure (tabs, accordion, "more"), flatten nesting, delete decoration, shorten copy, remove dead variants.
- Numbers: 1–2 brand colours + neutrals; 3–4 type sizes, 2–3 weights; one spacing scale; no card in card.
- Must not: remove needed functions, ARIA or information needed for decisions; flatten all hierarchy; oversimplify complex domains. List what was removed and why.

## typeset
- Map every text to a role (display, h1–h3, body, small, mono) on the site's scale; remove off-scale sizes.
- Apply `anti-slop.md` §5 typography: body ≥ 16px, measure 45–75ch, display ≤ 6rem, tracking ≥ -0.04em, weights 400–600, balance/pretty wrapping, more space above headings, tabular numbers.
- Fonts: only the site's pairing; load only used weights; metric-compatible fallbacks.
- Must not: add a third family; use italics or uppercase tracking for emphasis in UI.

## layout
- Diagnose first: squint test for reading order, grouping by proximity, rhythm, density, behaviour at 375 / 768 / 1440 and 200% zoom, long content, empty states, overlays.
- Write a one-line spatial thesis ("dense table left, quiet detail right").
- Fix with the 4px scale, `gap` instead of margins between siblings, structural breakpoints (grid that reflows), touch targets ≥ 44px.
- Must not: add containers or borders to fake grouping; use one-off spacing; let DOM/focus order diverge from visual order.

## colorize
- Audit tokens and states; find role gaps (no success colour, accent used for three meanings), contrast failures and colour-only signals.
- Choose a strategy (temperature, dominant hue, dosage) from the site's palette; extend roles, not swatches (`palette-to-theme.mjs` regenerates light and dark together).
- Verify contrast in every state and both themes: body 4.5:1, large text, controls, icons and focus 3:1.
- Must not: replace a confirmed brand; use colour alone for meaning; scatter tiny accents; rely on translucent overlays whose contrast depends on what's behind.

## harden
- Test extremes: very long/short text, emoji, Turkish casing (`İ/ı`), RTL if relevant, huge numbers, 1000+ items, empty data.
- Test failures: offline, timeout, 400 / 401 / 403 / 404 / 429 / 500 each with its own state; validation; permissions; concurrent edits.
- Test i18n: translations 30–40% longer, date/number/plural formats via `Intl`.
- Fix: overflow (`min-w-0`, truncation with full text available), empty/loading/error states (kit `ui/empty-state`, `expressive/skeletons/*`), retry, debounce search ~300ms, throttle scroll ~100ms, disable on submit (10 rapid clicks = one request), isolate failing widgets.
- Check at 200% zoom and on a throttled network.
- Must not: fix text widths; block the whole UI for one failure; leave errors generic; trust client validation alone.

## clarify
- Read the whole flow, then mark ambiguous verbs, jargon, vague states, missing consequences, inconsistent terms, redundancy.
- For each state decide: the one fact needed now, the next action, supporting context, tone.
- Rewrite by function: buttons name actions; forms have real labels and helpful errors; loading says what is happening; empty states say how to start; success says what happened and what's next.
- Must not: change facts, legal meaning or domain terms without asking; use Evet/Hayır/Tamam/Gönder for confirmations; use placeholders as labels; blame the user; vary terms for style.

## adapt
- Name source and target context (device, input, screen, connection, use) and list what won't fit or work.
- Rethink, don't scale: reorder, collapse, change components (table → cards, sidebar → sheet) with content-driven breakpoints (kit default 640 / 768 / 1024).
- Numbers: touch targets 44×44px, body ≥ 16px, email width ≤ 600px; test at 320px and very wide screens, both orientations.
- Must not: hide core functions on mobile; depend on hover; sniff devices instead of features; keep downloading `display:none` content.

## onboard
- Define the "aha moment" and the least the user must learn to reach it.
- Welcome (value, time estimate, skip) → minimal setup → 1–3 concepts with a step indicator → first success with sample data.
- Empty states have five parts: what appears here, why it matters, how to start (one action), a visual, contextual help. Variants: cleared by user (light), no results (a way out), no permission (explain), error (retry).
- Tours ≤ 3–7 steps, skippable, never repeated after dismissal; store completion per account and version (`onboarding-completed:v1:<userId>`).
- Must not: force long flows, block the UI, hide skip, or build a tutorial mode detached from the product.

## delight
- Pick a rare, meaningful moment (first success, completion, recovery). Write a one-sentence thesis.
- Use the smallest mechanism (a word, a micro-animation from motion mode presets, an illustration from the World).
- Must not: delay the task; break platform or accessibility conventions; play sound without consent; repeat to exhaustion; joke about money, loss, privacy or blocked work. Loops stop when hidden.

## extract
- Find patterns used 3+ times with the same intent (components, hard-coded colours, spacing, type styles, easing).
- Prefer an existing kit component or token; otherwise create one following `components.md`, migrate every instance, check visual parity, delete the old code. Offer to add new components back to the kit.
- Must not: abstract one-offs or things that differ in intent; make components so generic they lose meaning; mint a token per value.

## tidy (code, not visuals)
Adapted from the UI SDK `ui-sdk-unslop` skill (vercel-labs/ui, Apache-2.0). Scope: the files this work changed (git diff) unless the user names others. Behaviour and public names do not change.
- Comments: delete ones that restate the next line, the name or the type; cut design explanations to the one fact the code can't show; anything over 3 lines becomes its reason or goes. Delete history/task narration ("now we…", "fixed the bug where…", "as requested"), section banners (split the file instead), and hedge or sales words (robust, seamless, simply, just, ensure, leverage, utilize, note that).
- Keep: a short *why* (browser bug, WAI-ARIA rule, trade-off, spec link), tool directives (`eslint-disable`, `@__PURE__`), JSDoc on exported props that says more than the name (default, unit, when it's called).
- Code: delete defensive checks the types already rule out (`if (!items)` on `Item[]`, `?? []` on a value that can't be undefined, try/catch around code that can't throw); a cast or `!` needs a reason or a better type; inline one-caller helpers and pure rename wrappers; rename vague names (`data`, `result`, `temp`, `flag`, `item2`) to what they hold; delete options nobody passes and one-setting config objects; delete logs, probes and commented-out code.
- Then: type-check, lint and format with the project's scripts and check their exit codes; reread each remaining comment and delete it if the code reads the same without it; revert any change that doesn't make the code clearer.
- Must not: rename public exports or props, change behaviour, or strip the header comment that kit files use for the catalog (`// ui-craft: …` / `// Ported from …`).

## polish
- Read the site's decisions; classify each drift: missing token, one-off implementation, conceptual mismatch, local defect.
- Triage in order: broken or blocked tasks and inaccessible paths → missing states → flow and hierarchy drift → visual and motion detail → cleanup.
- Go through the 15 points in `../effects/references/feel.md` §4.
- Verify the full path with mouse, keyboard and touch at 375 / 768 / 1440, light and dark. Finish with a source diff summary.
- Must not: redesign covertly; add animation to "show" polish; create one-off tokens.
