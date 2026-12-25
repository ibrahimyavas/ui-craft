# Diagram rules

Adapted from cathrynlavery/diagram-design (MIT, Cathryn Lavery). Geometry and layout values follow that system; colour and type are mapped onto ui-craft kit tokens so every diagram matches the site it lives in.

## 1. Budget and density

- At most **9 nodes, 12 arrows, 2 accent elements, 2 callouts** per diagram. Over that → overview + detail.
- Target density is low: generous gaps, no filler boxes, no decorative icons.
- Deleting is usually the best edit.

## 2. Token mapping (the only colours allowed)

| Diagram role | Kit token | Used for |
|---|---|---|
| paper | `--canvas` | background, label masks, opaque under-rects |
| paper-2 | `--canvas-subtle` | framed variant, zones |
| ink | `--fg` | node strokes, node names |
| muted | `--fg-muted` | default arrows, secondary text |
| soft | `--fg-subtle` | sublabels, boundary labels |
| rule | `--line` | hairlines, zone strokes, legend rule |
| rule-solid | `--line-strong` | axes, baselines |
| accent | `--primary` | the 1–2 focal elements and the main path |
| accent-tint | `color-mix(in srgb, var(--primary) 8%, transparent)` | focal node fill |
| on-accent | `--primary-fg` | text on an accent fill |
| link | `--ink-blue` | HTTP/API calls, external links |

Light/dark come free: the classes read the tokens, and the site's `data-theme` switches them. Contrast: text ≥ 4.5:1, lines and arrows ≥ 3:1 against `--canvas` (the theme generator already guarantees this for `fg`, `fg-muted`, `primary`).

Node treatments (fill / stroke), as classes in `diagram.css`:
- `.dg-node` default: `--surface` / `--fg`, stroke 1
- `.dg-node.is-focal`: accent-tint / `--primary`
- `.dg-node.is-store` (databases, queues): `--fg` at 5% / `--fg-muted`
- `.dg-node.is-external`: `--fg` at 3% / `--fg` at 30%
- `.dg-node.is-optional`: `--fg` at 2% / `--fg` at 20%, dashed 4 3

## 3. Geometry

- **4px grid** for node origins, widths, heights, gaps and padding. (Type sizes, radii, stroke widths and opacities are exempt.)
- Node widths/heights from: 80, 96, 112, 120, 128, 140, 144, 160, 180, 200, 240, 320.
- Gaps between nodes from: 20, 24, 32, 40, 48. Padding inside boxes: 8, 12, 16.
- Radii: node 6, type tag 2, zone 8, start/end oval 20. Nothing larger; no `rounded-2xl` boxes.
- Strokes: 0.8 (tags, zones, hairlines), 1 (default), 1.2 (arrows, emphasis).
- **No shadows, no filters, no glows, no gradients** inside diagrams.

## 4. Type roles

| Role | Font | Size / weight | Notes |
|---|---|---|---|
| title | `--font-display` | page H1, outside the SVG | one per diagram |
| node name | `--font-body` | 12px / 600 | centred |
| sublabel | `--font-code` | 9px / 400 | ports, URLs, field types only |
| eyebrow | `--font-code` | 8px / 500, uppercase, tracking 0.18em | type tags, axis and zone labels, legend label |
| arrow label | `--font-code` | 8px / 400, tracking 0.06em, uppercase | ≤ 14 characters |
| callout | `--font-display` italic | 14px | at most 2 |

Turkish pages (`lang="tr"`): CSS uppercasing turns i into İ, so write English technical tags already in capitals in the source (`API`, `JOB`), or put `lang="en"` on those text elements. Turkish words uppercase correctly (`Mimari` → `MİMARİ`).

Uppercase tracked text is allowed here (eyebrow, arrow labels) because it is a diagram convention; it stays banned in UI copy. Mono is for technical strings only, never for whole diagrams. CJK labels: minimum 12px, sans 500.

## 5. Arrows and connectors

- **Orthogonal only.** Elbows are quarter arcs with r = 8 (min 6). Straight lines only when both ends share x or y.
  - One bend, down then right: `M x1,y1 V y2-8 Q x1,y2 x1+8,y2 H x2`
  - Two bends: `M x1,y1 H mid-8 Q mid,y1 mid,y1+8 V y2-8 Q mid,y2 mid+8,y2 H x2`
- Ports sit on the straight part of an edge, ≥ 8px from a corner, leaving perpendicular to the edge. Several arrows on one edge: spread at L·k/(N+1), ≥ 12px apart.
- Parallel routes ≥ 12px apart. A crossing gets a bridge (8px arc) on the less important arrow. Never route behind a box that is not an endpoint.
- Colour: `.dg-arrow` muted by default; `.dg-arrow.is-main` accent for the headline path; `.dg-arrow.is-link` for HTTP/API; `.dg-arrow.is-async` dashed 4 3 with an open head.
- Markers: `markerWidth 8, markerHeight 6, refX 7, refY 3, orient auto`, polygon `0 0, 8 3, 0 6`. Define `-arrow`, `-arrow-main`, `-arrow-link` (filled) and `-arrow-open` (polyline, no fill).
- **Draw arrows before boxes**, so boxes (with their opaque under-rect) sit on top of line ends.

## 6. Labels

- Arrow labels ≤ 14 characters, uppercase, centred on the segment, on an opaque `paper` mask (rx 2, about 36×12 for short labels; width ≈ 0.62em per mono character + 8), 6–10px off the stroke. Never on the line, never vertical.
- Every branch out of a decision is labelled.
- No legend item without a matching element, no element type without a legend item.

## 7. Zones, legend, page

- Zones (tiers, trust boundaries): fill `--fg` at 2%, stroke `--line` 0.8, rx 8, eyebrow label on a mask at the top-left. Max 3 flat zones; no nesting beyond one level.
- **Legend is a strip under the diagram**, never inside it: a hairline 8px above, eyebrow label, items ~160px apart; add ~60px to the viewBox height.
- Page (standalone): title and optional one-line subtitle in HTML above the SVG (no eyebrow/kicker above the title: banned by the craft floor in build mode anti-slop.md §5); borderless by default. Framed variant: `--canvas-subtle`, 1px `--line` border, radius 8, padding 24. Wrapper `overflow-x: auto` with the SVG at its viewBox width minimum.

## 8. SVG skeleton (accessibility contract)

```html
<svg viewBox="0 0 W H" role="img" aria-labelledby="SLUG-title SLUG-desc" class="dg">
  <title id="SLUG-title">Short name, ≤ 60 chars</title>
  <desc id="SLUG-desc">One sentence about what it shows (content, not geometry).</desc>
  <defs>…markers with ids SLUG-arrow, SLUG-arrow-main…</defs>
  <rect class="dg-bg" …/>      <!-- 1 background -->
  <g class="dg-zones">…</g>    <!-- 2 zones -->
  <g class="dg-arrows">…</g>   <!-- 3 arrows -->
  <g class="dg-nodes">…</g>    <!-- 4 nodes (under-rect + rect + tag + name + sublabel) -->
  <g class="dg-labels">…</g>   <!-- 5 arrow-label masks + text -->
  <g class="dg-legend">…</g>   <!-- 6 legend strip -->
</svg>
```

- `<title>` is the first child. Ids are prefixed with the slug and unique in the page (two diagrams on one page must not share ids). Purely decorative SVGs get `aria-hidden="true"` instead.
- Static by default. Optional motion (e.g. the main path drawing once) must leave the static frame meaningful and respect reduced motion.

## 9. Anti-patterns

Dark mode with cyan/purple glow · mono as a blanket "dev" font · identical boxes for every node type · legend floating inside the diagram · arrow labels without masks · vertical text · three equal cards as a "diagram" · any shadow · large radii · accent on every important node · content hidden behind hover · Mermaid-style auto layout with crossing spaghetti · any connector rule broken.
