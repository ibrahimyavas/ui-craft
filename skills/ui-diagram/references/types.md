# Diagram types

Pick by what must be understood. Each type lists when to use it and its layout rules on top of `diagram-rules.md`.

## Architecture
Use for: how parts of a system connect (services, stores, external APIs, users).
- Group by tier or trust boundary (zones, max 3). The primary flow runs in one direction (left → right or top → bottom).
- 1–2 focal nodes (`is-focal`), typically the thing being explained or changed.
- Stores (`is-store`), external services (`is-external`), optional parts (`is-optional`) are visually distinct; legend lists exactly the treatments used.
- Arrow colours: main request path accent, API/HTTP `is-link`, async/queue `is-async`.

## Flowchart
Use for: decisions and branches in a process.
- Shape carries meaning: start/end oval (rx 20), step rect (rx 6), decision diamond (≤ 3 exits), merge = filled dot r 4.
- Top → bottom. Every exit of a decision is labelled (YES / NO / TIMEOUT…).
- Accent only on the happy path or the one decision that matters.

## Sequence
Use for: who talks to whom, in what order (API calls, auth flows).
- Actors in a row at the top (≤ 5); lifelines dashed 3 3 in `--line`.
- Activation bars 8px wide, `--fg` at 6% fill. Calls solid with filled heads; returns dashed with filled heads; async dashed with open heads.
- ≥ 24px between message rows; ≤ 12 messages. One combined fragment (alt/loop) at most, max 2 regions, inset ≥ 12px from lifelines.
- One accent message: the success that matters.

## Timeline / roadmap
Use for: events in time, releases, history.
- One horizontal baseline (`--line-strong`, stroke 1). Ticks with dates in the arrow-label role; show the unit.
- Events: circles r 4; milestones: accent circles r 6 (≤ 2).
- Labels alternate above and below the line with a 1px drop. **Spacing matches real time**; do not space events evenly if they are not.

## Quadrant (2×2)
Use for: prioritising items on two axes.
- Two 1px axes through the centre; axis labels one word each, eyebrow role, beyond the arrow tips; arrows end 60–80px inside the edge.
- Items are r 4 dots with labels 8–10px away; ≤ 12 items. Accent on the "do first" item only.
- Consultant variant: four labelled cells (240×160 or 280×180), one focal cell, numbered corner tags.

## Process / steps
Use for: a linear procedure without branches (onboarding, checkout).
- 3–7 steps in one row (wraps to a column on mobile). Numbered eyebrow tags; arrows are straight.
- The current or most important step is focal. If there are branches, it is a flowchart.

## Layer stack
Use for: what sits on top of what (tech stack, protocol layers, product tiers).
- Full-width bands, equal height, ordered top (closest to the user) → bottom. Labels left-aligned inside; one focal band.

## Tree / org chart
Use for: hierarchy (teams, sitemaps, category trees).
- Top → bottom, parents centred over children, orthogonal connectors from a shared bus line.
- ≤ 3 levels per diagram; deeper → split by branch. Leaves can use the thin stroke (0.8).

## Comparison
Use for: two or three options side by side.
- Columns with varied widths (e.g. 1.1fr 1fr 0.9fr), not three identical cards. Rows are the criteria; the recommended option is the one focal column. No checkmark confetti: use short words.

## Not covered here
Sankey, Gantt, ER/schema, state machine, swimlane, Venn, Wardley map, data charts (bar/line/scatter) and ~40 more: if the `diagram-design` skill is installed, invoke it and pass the token mapping (§2 of `diagram-rules.md`) and the site's fonts. Data charts inside a product UI belong to the kit's `dashboard/charts/*` instead.
