# Refine mode

One verb, one target, one pass. Each verb changes only what it names and leaves the rest of the site alone.

Standards: `<plugin>/skills/ui-craft/build/references/anti-slop.md` (direction, passes, craft floor §5), `tokens.md`, `components.md`, and motion mode's `motion-presets.md`. Verbs adapted from pbakaus/impeccable (Apache-2.0), rewritten for the kit.

## How every verb runs

1. **Name the target and the verb.** If the request is vague ("make it better"), run review mode first and offer the verbs its findings point to.
2. **Read the site's decisions**: its `ui-plan.md` (direction, palette, fonts, radius, motion intensity) and `src/styles/theme.css`. A verb never introduces a new colour, font, radius, shadow or motion style the site does not already own; if it needs one, ask first and name what it adds and why.
3. **Before**: screenshot the target in the browser pane (1440 and 375, light and dark).
4. **Say the plan** in 3–6 lines (what changes, what stays) and wait for a yes unless the user already said to go ahead.
5. **Change** using kit tokens and components only.
6. **After**: same screenshots, side by side with before; run the verb's checks; type-check; console clean.
7. **Report** what changed and what was deliberately left. Suggest `polish` as the closing verb when several verbs ran.

## Verbs

Rules and numbers for each are in `references/verbs.md`.

| Verb | Use when | One-line rule |
|---|---|---|
| **bolder** | One named section reads flat next to its neighbours | One decisive move in the site's own vocabulary, then quiet its surroundings |
| **quieter** | Too loud, busy or aggressive | Keep the point of view, lower intensity: saturation, weight, motion, count |
| **distill** | Clutter, competing actions, feature creep | One primary goal; consolidate, disclose progressively, delete |
| **typeset** | Hierarchy, readability or font use is off | Role scale, measure, tracking and weights per `anti-slop.md` §5 |
| **layout** | Grouping, rhythm, reading order or density is off | Proximity, one spacing scale, `gap`, structure-driven responsiveness |
| **colorize** | Grey/flat UI needs meaning or atmosphere | Colour roles from the site's palette, contrast in every state and theme |
| **harden** | Works only with perfect data and a fast network | Extremes, errors, i18n, states, double-submit, zoom |
| **clarify** | Copy is vague, jargon-heavy or inconsistent | Each state: the one fact, the next action, in the product's words |
| **adapt** | Must work on another size, input or medium | Rethink for the context; never hide core functions on mobile |
| **onboard** | First run or empty states feel dead | Shortest path to the first success; five-part empty states |
| **delight** | A rare, meaningful moment deserves character | Smallest mechanism, never blocks, never on frequent actions |
| **extract** | Same pattern or hard-coded value repeated 3+ times | Move it into a kit component or token; migrate all uses |
| **tidy** | Generated code is noisy: narrating comments, defensive checks, vague names | Code-level unslop on the changed files; behaviour and public names unchanged |
| **polish** | Final pass before shipping | Fix drift, missing states and small defects; never a covert redesign |

New materials and named effects (glass, clay, glow, button effects) belong to **effects mode**. Animation verbs (animate, overdrive) belong to **motion mode**; reviews and scores belong to **review mode**.

## Hard limits

- Scope is the named target. No drive-by edits elsewhere.
- No new claims, numbers or features in copy; no changes to legal or factual text without asking.
- Accessibility never regresses: contrast, focus order, labels, ARIA and reduced motion are rechecked after every verb.
- A clean detector or checklist is not proof; the before/after screenshots are the evidence.
