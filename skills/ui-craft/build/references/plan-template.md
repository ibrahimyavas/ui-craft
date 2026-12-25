# ui-plan.md template

Use when plan mode and the writing-plans skill are unavailable. Write it to the project root, show it, and wait for an explicit yes before writing code.

```markdown
# UI plan: <product / page>

## Brief
- Who it is for, what they should do on this page, the one primary action.
- Business type → visual intensity (calm / balanced / expressive).

## Direction (five lines; see anti-slop.md §1)
- Product:
- Character: (2–3 concrete words; not clean/modern/sleek/minimal/premium)
- World:
- Moments: (the only places for rich colour, texture, motion)
- Signature:
- Template test: would this page still fit if the product name were swapped? (must be "no")

## Decisions (from the preview round)
- Direction: <editorial | product SaaS | technical | warm | data dense | expressive dusk>
- Palette: <slug> (approximate? yes/no) → `src/styles/theme.css` via palette-to-theme
- Fonts: <display> / <body> / <mono>
- Radius: <scale>
- Dashboard layout: <if any>

## Pages and sections
| Page | Section | Kit id (or "new") | Content source |
|---|---|---|---|
| / | Header | blocks/navigation/... | nav from brief |
| / | Hero | blocks/heroes/... + motion mode recipe | headline, CTA, real image |

## Motion moments (max 1 hero + 1–2 others)
- Hero: <recipe> — lead / support / still, total duration
- Transitions: <page | scroll | enter-exit> — where and why

## Questions for the user (answer before approval)
- Beta components: <section> needs a <rating / colour picker / date input / cropper / resizable / carousel / scroll area>. A) UI SDK `sdk/<name>` (beta, pinned) or B) <stable alternative>?
- Agent bridge (only if relevant): should an AI assistant be able to operate <these controls>? It reaches only UI SDK components.

## New components
- <name>: why nothing in the kit fits; add back to kit? (ask)

## Verification
- Light/dark, 375 / 1440px, keyboard, reduced motion, console, layout shift.
```
