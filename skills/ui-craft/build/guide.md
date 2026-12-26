# Build mode

Builds UI the way the user's kit is built: React 19, Tailwind 4, Radix, Phosphor, kit tokens. Decide first, plan second, code third, verify last.

## When another mode fits better
- Hero animation, page/scroll transitions, enter/exit motion → **motion mode** (call it from step 4 here too).
- "Make this screenshot/photo/site into my system" → **extract mode**.
- "Review / audit / clean up this UI" → **review mode**.
- Change how an existing screen feels or behaves (bolder, calmer, simpler, production-ready, clearer copy, mobile, empty states, final polish) → **refine mode**.
- Glass, clay, glow or another surface style, button effects, or a named menu, CTA or footer pattern → **effects mode**. During a build, choose the style in the direction and apply it after step 3.

## 1. Decision round (every new site, never skip, never guess)

Every site gets its own palette, fonts, radius and layout. **Run this round for each new site or project, every time.** Never carry over a previous site's choices as defaults and never store choices in the plugin; they live only in that project (`src/styles/theme.css` and its `ui-plan.md`). Within one project, reuse what that project's `ui-plan.md` already records.

Ask in this order, one question per topic (`AskUserQuestion` or your question tool; otherwise numbered options in chat), and **do not continue until each is answered**:

1. **Palette.** Run `node <skill>/scripts/palette-to-theme.mjs --list`. Open `build/preview/preview.html` (your browser or the user's) so they see every palette as light/dark UI samples. Offer 3–4 that fit the brief plus "another one / my own hex". User palettes are marked approximate: say so.
2. **Fonts.** Show the preview's font section; offer pairings that fit the chosen direction (`references/style-directions.md`), sourced from `FONT_PAIRINGS` in `kit/src/lib/theme.ts`.
3. **Radius.** Keskin 0px / Hafif 4px / Dengeli 8px / Yumuşak 12px / Çok yumuşak 16px + pill (button/input radius; multipliers 0 / 0.667 / 1.333 / 2 / 2.667).
4. **Dashboard layout** (only if the work includes app screens): sidebar+topbar, topbar, bento KPI, dense table.
5. **Motion** (only if a hero or transitions are in scope): hand off to motion mode's question round.

If the user already stated a choice in this request, confirm it in one line instead of asking. If they say "you decide", pick for this site, show the preview of your pick, and get a yes.

Font pairing ids map to `FONT_PAIRINGS` in `kit/src/lib/theme.ts` (e.g. Fraunces / DM Sans / DM Mono = `soft`). Write the chosen fonts into the project's theme file:

```css
@import "@fontsource-variable/fraunces";   /* npm i the matching @fontsource packages */
@import "@fontsource-variable/dm-sans";
:root { --font-display: "Fraunces Variable", Georgia, serif; --font-body: "DM Sans Variable", system-ui, sans-serif; }
```

## 2. Direction, plan, then wait

First write the site's five-line **direction** (Product, Character, World, Moments, Signature; rules and banned words in `references/anti-slop.md` §1) and run its template test. The direction decides where colour, texture and motion are allowed (only the Moments) and what the hero shows (from the World).

Then write the direction, the decisions, page/section list (with kit ids), motion moments and any new components into a plan.

The plan must also **ask, not assume**, two things when they apply (see `references/sdk-components.md`):
- **Beta components**: if a section needs a rating, colour picker, segmented date/time input, image crop, resizable panels, carousel or styled scroll area, list the UI SDK option (`sdk-beta` in the catalog, beta, pinned) next to its stable alternative and ask which to use. Never pick an `sdk-beta` item silently.
- **Agent bridge**: if the site has forms or controls an AI assistant might operate, offer the optional UI SDK agent bridge, saying that it only reaches UI SDK components.

Plan tooling:
- Preferred: your plan mode, if you have one (in Claude: `EnterPlanMode`, write the plan, `ExitPlanMode` for approval).
- Else, if the `writing-plans` skill is available, use it.
- Else, write `ui-plan.md` from `references/plan-template.md` and ask for a yes.

**No code before approval.**

## 3. Build

1. **Theme.** `node <skill>/scripts/palette-to-theme.mjs <slug> --default --radius <m> > src/styles/theme.css`; import after `tokens.css`. Set the fonts (see `references/tokens.md`).
2. **Components, kit first.** Search `references/kit-catalog.md`; copy with `node <skill>/kit/scripts/add.mjs <ids> --to <project>/src`; run the printed `npm i` line. Nothing fits? Check `references/external-sources.md` (licensed libraries to port from) before writing from scratch; either way follow `references/components.md`.
3. **Content.** Real copy and real assets. Replace every `demo-images` default. Apply the nine passes in `references/anti-slop.md` §3 as you build, not only at the end.
4. **Motion.** Use motion mode's presets and recipes; nothing ad hoc.
5. **Dashboards.** Follow `references/dashboards.md`.

## 4. Verify (in a real browser, not by reading code)

- Run the project's dev server and open it in a browser.
- Check light and dark (`data-theme`), 375px and 1440px, keyboard focus, `prefers-reduced-motion`, console errors, layout shift.
- Run `npx tsc --noEmit` (or the project's typecheck).
- Go through the final checklist in `references/anti-slop.md` §4. Fix, re-check, up to three rounds; report anything left honestly.

## 5. Give back to the kit (optional, ask first)

If you wrote a reusable component, offer to add it to the kit: copy into `<skill>/kit/src/components/<collection>/<group>/`, run `node <skill>/kit/scripts/registry.mjs` and `node <skill>/scripts/build-catalog.mjs`. If the user keeps a separate copy of the kit as its own repo, offer to add it there too (ask for its path).

## References
- `references/kit-catalog.md` — every kit component (id, export, props, tags)
- `references/external-sources.md` — licensed libraries to port from when the kit has no match
- `references/sdk-components.md` — UI SDK beta components (ask in the plan), setup, styling contract, agent bridge
- Diagrams (architecture, flow, timeline, quadrant…) → **diagram mode**
- `references/tokens.md` — token roles, palette → theme, type, radius, spacing
- `references/components.md` — kit-first workflow, new-component conventions, interaction details
- `references/style-directions.md` — six directions with palette/font/radius/motion budgets
- `references/dashboards.md` — layouts and data-display rules
- `references/anti-slop.md` — direction, audit signs, nine passes, final checklist
- `../effects/references/showcase.md` — hero editing order and named section patterns
- `references/plan-template.md` — fallback plan file
- `palettes/user/gradients.json` (20 user gradients, approximate), `palettes/presets/presets.json` (5 starters)
- `preview/preview.html` — the decision preview page
