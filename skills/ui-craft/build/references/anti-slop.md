# Anti-slop: direction, audit, nine passes

How to keep (or get) a UI from looking machine-generated. Use it in three places: build mode writes the **direction** before planning and runs the **passes** while building; review mode runs the **audit** and picks a **mode**; every skill runs the **final checklist** before saying done.

Adapted and rewritten from heydamir/unslop (CC BY 4.0, Damir Sokolovsky), merged with ui-craft's own rules. Values below are ui-craft's; where unslop and ui-craft differed, the reconciled rule is stated.

## 1. Direction (five lines, written before the plan)

| Line | What it says |
|---|---|
| Product | What it does and for whom, one plain sentence. |
| Character | Two or three concrete words. Not allowed: clean, modern, sleek, minimal, premium (they describe every product). |
| World | The place or material the product belongs to (a roastery, a ship's bridge, a ledger). It picks the neutral tint, the accent and the hero visual. |
| Moments | The one or two places that get rich colour, texture or detail (usually the hero, maybe one feature band). Everything else stays quiet. |
| Signature | One small detail repeated consistently (a hairline rule under section labels, a stamp-like date format, a keycap style). |

Template test: if you swap the product name and the page still fits, the direction is too weak. Push the world harder. A real brand stays; violet-to-blue gradients, sparkles and glow are not a brand.

## 2. Audit (review mode, or before restyling anything existing)

List one line per sign found, with where it is. Then choose a mode:

- **Heavy**: signs across colour, type, icons and copy. Full nine passes, new direction.
- **Light**: mostly designed, a few signs. Fix only those; keep brand, palette, type, layout and visuals. Bigger ideas go in the report as suggestions.
- **None**: say so. Offer at most three small refinements with exact values, applied only on a yes.

### Signs (what to look for → fix)

**Surfaces and colour**
- Purple/blue or violet/pink gradients on surfaces or the active nav item → one neutral surface; accent only where it means something.
- Gradient text (headings, numbers, logo) → solid text.
- Coloured glows, coloured drop shadows, radial washes, blurred blobs → remove; depth from surface steps and hairlines.
- Neon or saturated borders → hairline `border-line` (6–10% of the text colour).
- Glass cards with inner highlight and coloured shadow → plain raised `surface` + hairline.
- Many near-identical tints of one hue for text → three text roles (`fg`, `fg-body`/`fg-muted`, `fg-subtle`).
- Purple on black, neon accents, rainbow colouring → the palette's own accent, once or twice per screen.
- Plain pastel tints or a cream page background picked by default → a neutral tinted by the World. Cream stays only if the palette or brand really has it.
- Harsh two-stop gradients → eased stops in neighbouring hues, or none.
- Blurry glow or radial orb behind the hero, dot grid backgrounds → nothing, or a real visual.
- Random drop shadows → one shadow scale with one light direction, only on things that float.
- Liquid glass everywhere → one or two floating controls at most.
- The same large soft radius on everything → radius by size, from the site's choice.
- Everything highlighted → `primary` once or twice per screen.

- **Exception, chosen styles:** glass, clay, glow, neubrutalism, future medieval and similar are fine on the surfaces where the user asked for them and `ui-plan.md` (or this conversation) says so. Then judge how well they are made (effects mode), not whether they exist. Unrequested, the rules above apply.

**Type**
- Headings at 700–900 → 400–500 (600 max); hierarchy from size.
- Wide-tracked uppercase labels in UI → sentence case, tracking 0. (Diagrams have their own eyebrow role; see diagram mode.)
- Too many sizes/weights → the scale in `tokens.md`; weights 400 and 500.
- Italic for emphasis → colour or weight. (A serif italic as a deliberate display style is a direction choice, not emphasis.)
- Negative tracking under 16px → 0. Display ≥ 40px may use -0.02em, ≥ 56px -0.03em.
- One italic (or serif italic) word in the headline → same style for the whole line.
- Inter, Geist, Space Grotesk or Instrument Serif because they are the default → a pairing chosen for this site. Keep them if the user or brand picked them.
- Dots between words (`Fast · Simple · Yours`) as decoration → a sentence, or a list. Fine between short metadata items.
- Mixed number formats → one format, `tabular-nums`, locale-aware (`Intl.NumberFormat`).

**Icons**
- Emoji as icons, labels, status or counts → one line icon set (kit: Phosphor via `@/lib/icons`), or nothing.
- Mixed icon sizes/colours → one size (16 or 18), one weight, text-role colour, fixed icon column, 8–10px gap.
- Default Lucide icons everywhere → the project's own set (kit: Phosphor), and fewer of them. An existing project that uses Lucide keeps it.
- An arrow on every button, animated arrows → an arrow only where it means "goes elsewhere", standing still.
- Tick icons as bullets → a plain list; ticks only for real included/not included comparisons.
- Sparkle for anything "AI" → remove, or a plain icon that explains.

**Spacing**
- Arbitrary values (`mt-[13px]`) → 4px scale: 4 8 12 16 20 24 32 40 48 64 80 96 128.
- Rows in one list with different heights/gaps → one height (32 compact, 36 default, 40–44 touch), one gap.
- Group closer to its neighbour than to its own items → smaller gaps inside groups, larger between.
- Sibling cards with different padding → one padding (20–24).

**Copy**
- Greeting headlines with name/emoji → the page or period as title.
- Exclamation marks → plain statements.
- Changes with no reference ("+12%") → say against what ("+12% vs last week").
- Wordy placeholders ("Search anything…") → "Search" / "Ara".
- Hype words (seamless, unlock, supercharge, magic, revolutionize; TR: devrim niteliğinde, sihirli, sınırsız, yeni nesil) → say what it does.
- "It's not X, it's Y" (TR: "X değil, Y") → say what it is.
- Long dashes in every other sentence → full stop or comma; at most one per page.
- "quiet", "real" and similar favourite words again and again → the concrete word, or nothing.
- Two-word fragments ("Fast setup. Zero hassle.") → one full sentence with a fact.
- Invented testimonials, names or numbers → never write them. Leave the section out, or mark it as waiting for real content.
- Trailing periods on labels/buttons → none.
- Unverifiable claims ("10x faster", "Trusted by 10,000+ teams", unsourced stars/avatar rows) → ask if real; otherwise remove.
- Fake data (`[X]`, `123,456`, `Lorem`) → plausible numbers and real copy.

**Components**
- Glowing pills for counts, plans, shortcuts → quiet mono text or `ui/kbd`.
- PRO / New / Beta badges everywhere → remove, or one quiet text badge.
- Every element a full pill → radius by size (see Details).
- Rainbow/glowing chart bars, every chart in accent shades → one or two series, muted grid, one highlight in `primary`.
- Sparkline on every stat card → number, label, change. Sparkline only where trend is the point.
- Everything inside a card → space and hairlines first; a card only for something that can be picked up, clicked or compared.
- Coloured stripe on a card's left edge → remove (also a **ban** in §5).
- Fake terminal window → only if the product really runs in one, with real output.
- Three pricing tiers by habit → as many as there are; one or two is fine, a table when the differences matter.
- Pulsing green dot → only for something live, without the pulse, and with a word ("Çalışıyor").
- Missing loading states → skeletons with the final sizes for loads over ~300ms.
- Three equal cards side by side → one main element, varied widths.
- Logo as gradient tile, orb or sparkle → wordmark, or name + flat one-colour mark.

**Landing pages and heroes**
- Pill badge above the headline → remove, or a quiet text link if it is real news.
- Headline that fits any product → the product's own nouns: what it does, for whom.
- Gradient/shimmer on the headline → solid.
- Blobs, orbs, grids or glowing lines behind the hero → plain background, the chosen texture, or one real product visual.
- Everything centered and stacked → asymmetric split, or text on calm space over a large product view.
- Three or more buttons, chips or avatars under the CTA → one primary, at most one secondary.
- No product to be seen → a real screenshot, a working demo or a short clip near the top.
- Feature cards with emoji and vague lines → fewer features, concrete copy.

**Visuals**
- Glossy 3D blobs, chrome liquid, nebulas, robots, brains, circuits, holograms, rockets → the product itself, or one concrete object from the World.
- Text, fake buttons or logos baked into images → real text in the page.
- A visual in every section → one visual, usually only the hero.
- Image edges that fight the page → match the background (mask or gradient into `canvas`).

**Motion** (details in motion mode `motion-presets.md`)
- `animate-pulse` / `animate-ping` / breathing glows on things that are not live → static.
- `transition-all`, `hover:scale` on cards → colour or surface step on hover; press scale 0.97–0.98 on buttons only.
- Bouncy springs, visible overshoot → ease-out (`EASE.out`) or `SPRING.*` presets (no visible overshoot).
- Every section fading in on scroll → content is simply there; keep one reveal for one Moment.
- Hover effects on everything → only on things that can be clicked, colour first.
- Everything flying in from different directions → one short fade-and-rise (6–12px), stagger 40–60ms, max six items.
- Animated width/height/top/left → transform and opacity.
- Parallax and scroll-floating elements → static by default. **ui-craft reconciliation:** allowed only when the site's motion intensity is "İfadeli" and the user chose it; never in app/dashboard screens.

## 3. The nine passes (in order, each across the whole screen before the next)

1. **Spacing**: 4px scale, equal things equal, grouping by gaps.
2. **Colour**: neutral ramp from the chosen palette, three text roles, one accent, hairlines.
3. **Icons**: one set, one size, one column; remove decorative ones.
4. **Copy**: facts, no hype, no exclamation, comparisons stated.
5. **Type**: the chosen pairing, weights 400–500 (600 max), scale, tracking rules, tabular numbers.
6. **Layout**: one primary action, quiet nav, real proportions (sidebar 240–280, top bar 56–64, content max ~1440–1600, page padding 24–32), asymmetric heroes.
7. **Details**: nested radii (inner = outer − padding, min 4): keycap/tag 4–6, inputs/buttons 8–10, cards 12–16, panels 14–20 (scaled by the site's radius multiplier); visible focus ring; table row states distinguishable.
8. **Visuals**: one visual, from the World; matched edges; fixed dimensions; WebP/AVIF at 2×; real alt text.
9. **Motion**: one load entrance at most, presets only, reduced motion handled.

## 4. Final checklist (before "done")

- [ ] Direction written; every pass follows it; template test passes.
- [ ] Spacing on the 4px scale; equal things equal.
- [ ] Icons, labels and numbers each in one aligned column.
- [ ] One tinted neutral ramp, three text roles, one accent; text on accent ≥ 4.5:1.
- [ ] No hue gradients on UI, gradient text, glows, coloured shadows or blobs. (The user's palette gradients appear only in the chosen hero/moment; styles the user asked for are the §2 exception.)
- [ ] No emoji in the interface; one icon set, one size.
- [ ] Weights 400–600; no tracked uppercase UI labels; no italic emphasis; no negative tracking on small text.
- [ ] No exclamation marks, no trailing periods on short strings, no greeting headline, no unverified claims, no fake data.
- [ ] Numbers in one format, tabular; nested radii add up; buttons share the control radius.
- [ ] Hero has a real visual, the chosen texture, or a product preview; no labelled placeholder box, no dead empty band.
- [ ] No default choices left: fonts, icons, radius, card rows, section fades and pricing tiers were each picked for this site.
- [ ] No "not X, it's Y", dash-heavy text or two-word fragments; no invented testimonials or numbers.
- [ ] No looping/bouncy motion; no animated layout properties; reduced motion handled.
- [ ] Light and dark checked; 375px and 1440px with no horizontal scroll; keyboard focus visible; no console errors; no layout shift.
- [ ] Every `demo-images` default replaced with real assets.
- [ ] Craft floor (§5): no banned structure tells; body ≥ 16px; every control has its states and names its action; errors say how to recover; touch targets ≥ 44px; 200% zoom works.

## 5. Craft floor (minimum quality bar, every site)

Adapted from pbakaus/impeccable (Apache-2.0, Paul Bakaus), rewritten for ui-craft. The site's direction overrides taste rules; it never overrides accessibility or the bans marked **ban**.

**Structure tells**
- **ban** Identical card grids (icon + heading + text × 3/6) as the default way to present anything → vary sizes, use a list, a table or one strong example.
- **ban** Hero-metric template (big number + label + sparkline row under the hero) unless the numbers are the product.
- Eyebrow / kicker labels above headings: not by default. **ui-craft reconciliation:** allowed only when the direction names it as the site's Signature, and then consistently, never on every section.
- Section numbers (01 / 02 / 03) only when order matters (steps, chapters).
- Modals only when the task needs interruption or protected focus (destructive confirm, short blocking form). Otherwise inline, a sheet, or its own page.
- **ban** One-sided coloured border bars and inset/pseudo-element side stripes as decoration.
- Hard offset shadows (`4px 4px 0`) only inside a declared neo-brutalist world.
- Monospace is for code, tabular numbers and technical strings, not a "technical" costume for whole UIs.
- **ban** System display faces (Impact, Arial Black) as the display voice; **ban** Unicode symbols or emoji as icons.
- **ban** Geometric masks (hexagons, blobs) cutting organic photo edges.
- Textures: hatching/stripes/grain only as the chosen World's hero moment, over the palette gradient; never as a generic page or section background. Grain only when the World is photographic/analog.

**Typography**
- Body text ≥ 16px on the web (14px only for genuinely secondary text; iOS zooms inputs under 16px).
- Measure 45–75ch (aim ~65). Display sizes ≤ 6rem. Tracking never tighter than -0.04em (‑0.02 to ‑0.03em usually reads best).
- Line height tuned to the face, not one ratio for everything. Light text on dark: slightly more line height, tracking and weight.
- `text-wrap: balance` on headings, `text-wrap: pretty` on body (the kit base layer sets both).
- More space above a heading than below it. Paragraph rhythm by spacing **or** indent, not both.
- Load only the weights you use; give web fonts metric-compatible fallbacks (`size-adjust` / `ascent-override`) to avoid layout shift.

**Colour**
- On a coloured surface, secondary text is a darker/lighter shade of that hue, never plain grey.
- Dark theme is designed, not a mechanical inversion of light (the theme generator already derives both; check them both).
- Colour is never the only signal: pair status colours with an icon, label or shape.
- Calming a loud design: saturation to ~70–85%, accent on ~10% of the surface, weights 900→600 / 700→500, motion distance 10–20px.

**States and behaviour**
- Every interactive element has hover, focus-visible, active, disabled and (where it applies) loading states; every data view has empty, loading and error states.
- Browser surfaces are themed: selection, caret, scrollbar, focus ring, form `accent-color` (the kit base layer does this from tokens).
- Touch targets 44×44px (never below WCAG's 24×24). Respect browser zoom (test 200%) and user font size.
- Reduced motion gets an intentional alternative (fade instead of slide), not only the kit's global safety net.

**Copy**
- Use the product's own words. Controls name their action ("Siparişi iptal et", not "Evet"/"Tamam"/"Gönder").
- Errors say what went wrong and how to recover; never blame the user; internal codes are secondary.
- Placeholders are not labels. Don't change factual or legal copy, or add claims, without asking.

**Resilience (harden)**
- Long and short text, emoji, very large numbers, 1000+ items, empty data; translations 30–40% longer; Turkish `İ/ı` casing.
- Offline, timeouts and status codes each have a state: 400 field errors, 401 to sign-in, 403 permission message, 404 not-found state, 429 rate-limit message, 500 generic error with a way to get help.
- Debounce search ~300ms; 10 rapid clicks must not double-submit; one failing widget never blanks the whole page.

**Optional detector**
impeccable ships a deterministic detector (`npx impeccable detect <path|url> --json`). It downloads a binary and sends telemetry by default: run it only with the user's OK, with `DO_NOT_TRACK=1`, and treat its output as hints, never as proof of quality.

## Images (when the hero needs one and an image tool exists)

Show the prompt, model and size and ask before generating. Prompt order: subject (one physical sentence) → setting → light and palette (name the page background colour) → style → composition (subject on one side, calm space for text) → exclusions (no text, letters, logos, UI, watermark) → format (slot aspect at 2× display size). Avoid "film grain/paper texture" in prompts (they produce artifacts). No tool: build a product preview in code, or leave an exact-size empty `surface-muted` slot and put the prompt in the report.
