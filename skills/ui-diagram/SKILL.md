---
name: ui-diagram
description: Draw editorial-quality diagrams as inline SVG (standalone HTML or a React component) in the site's own palette and fonts - architecture, flowchart, sequence, timeline, quadrant, plus process, layers, org/tree and comparison - with strict geometry (4px grid, orthogonal arrows, masked labels, no shadows), a node/arrow budget, accessible SVG, light/dark from tokens, and a deterministic checker. Uses the diagram-design skill for rarer types when it is installed. Use when the user asks for a diagram, chart of a system, flow, process, architecture, timeline, roadmap, org chart, sequence or 2x2. Turkish triggers - diyagram, şema, akış şeması, mimari şema, süreç diyagramı, zaman çizelgesi, yol haritası, organizasyon şeması, 2x2 matris.
---

# ui-diagram

Diagrams that look designed, not generated: few elements, exact geometry, one accent, the site's own tokens.

`<plugin>` = two folders above this skill's base directory. Rules adapted from cathrynlavery/diagram-design (MIT); colours and fonts come from the kit tokens instead of a fixed palette.

## 1. Ask (skip what the request answers)

- **What it must explain** (one sentence) and **for whom**. This decides the type, not the other way round.
- **Type**, offered from `references/types.md` (architecture, flowchart, sequence, timeline, quadrant, process/steps, layer stack, tree/org, comparison). If the content needs a type not covered there and the `diagram-design` skill is installed, invoke it and pass the token mapping from `references/diagram-rules.md` §2 so it matches the site.
- **Where it goes**: inside a site built with ui-build (React component, uses that site's theme) or standalone (one HTML file, kit default tokens or a palette from `palette-to-theme.mjs`).
- **Variant**: minimal (default) or framed.

## 2. Plan before drawing (show it, wait for a yes)

- The semantic pattern (what flows where, what contains what) in a few lines.
- The node list (≤ 9) and arrow list (≤ 12), which 1–2 elements get the accent and why, callouts (≤ 2).
- Over budget → propose an overview diagram plus a detail diagram.
- Remove-test: for every node, arrow and label, say what would be lost without it. Delete what loses nothing.

## 3. Draw

- Start from `assets/diagram-template.html` (standalone) or copy its `<svg>` and the classes from `assets/diagram.css` into a component (React: `components/diagrams/<name>.tsx`, CSS imported once).
- Follow `references/diagram-rules.md`: 4px grid, size and gap sets, orthogonal arrows with r=8 elbows, arrows drawn before boxes, masked labels, legend as a bottom strip, accessible SVG skeleton.
- Colours only through the diagram classes (which read kit tokens). No hex in the SVG.
- Text: real names from the user's system; no lorem, no invented services or numbers.

## 4. Check (always, before showing)

1. `node <plugin>/scripts/check-diagram.mjs <file.html|file.tsx|file.svg>`: accessible-SVG contract, ids, budget, 4px grid, banned effects, raw colours. Fix every error, rerun until clean.
2. Open it in the browser pane, light and dark, at its real width: no clipped text, labels attached to their arrows, no crossings without a bridge, even gaps, nothing outside the viewBox.
3. Say what was checked. If the visual check could not run, say "automated checks passed; not visually reviewed."

## References
- `references/diagram-rules.md`: geometry, token mapping, type roles, arrows and labels, legend, SVG skeleton, anti-patterns
- `references/types.md`: layout rules per diagram type
- `assets/diagram-template.html`: a complete, checked example (architecture) to start from
- `assets/diagram.css`: the classes for use inside a site
