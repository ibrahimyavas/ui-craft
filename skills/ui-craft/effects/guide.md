# Effects mode

The UI is already built. Change what its surfaces are made of, and leave everything else alone: structure, copy, spacing, behaviour and brand colours stay as they are. The user should recognise their own screen, only better finished.

The extended jobs below go further than surfaces. Use them only when the request asks for them; "add a glass effect" is not permission to swap the menu or the footer. If you notice such a problem, mention it in the report.

Reply in the user's language. Name styles by their usual names, and explain anything technical in plain words.

## Three jobs

| Job | Typical request | What it means |
|---|---|---|
| **Add** | "make the cards glass", "butonlara efekt ekle" | Put a style on surfaces that are flat now |
| **Repair** | "can't read the text on the glass", "gölgeler kötü duruyor" | Keep the style, fix why it fails. Don't restyle |
| **Swap** | "turn this from glass to clay" | Remove every trace of the old style, then add the new one |

### Extended jobs

| Request is about | Read |
|---|---|
| Feels slow, loading, forms, "looks AI-made", fine visual detail, broken on phones | `references/feel.md` |
| Animation, page or scroll effects, physics, "make it premium" | `references/motion.md` |
| Small interactions: switches, tabs, tooltips, press, drag, numbers | `references/micro.md` |
| A different menu, CTA section or footer | `references/sections.md` |
| A hero, image section, portfolio, page transition or showpiece web effect by name | `references/showcase.md` |
| A design word the user mentions or can't find (scrim, duotone, squircle…) | `references/terms.md` |
| Final polish before release | section 4 of `references/feel.md` |
| Going live, "is anything missing?" | `../review/references/launch.md` |

The workflow below applies to them too, with two differences. They may change structure or behaviour, so the plan names exactly what. And when the user asks for "everything" or pastes a long list, don't apply it all: pick the few that suit this page, say why, and list the rest as options. A page with twenty effects is slower and looks cheaper than one with two.

## Workflow

### 1. Survey

Read the target files plus wherever colours, radii and shadows are defined (CSS variables, Tailwind config or `@theme`, a theme file). Find existing effects:

```
backdrop-filter|backdrop-blur|box-shadow|shadow-|drop-shadow|gradient|bg-white/|bg-black/|filter:|blur\(
```

Establish four things, because the recipe depends on them:
- **How styling is done here**: plain CSS, Tailwind version, CSS modules, component variants (cva). Use the same mechanism.
- **What is behind each target surface**: flat colour, gradient, photo, scrolling content.
- **Themes**: whether dark mode exists and how it is switched.
- **Shared components**: if twelve buttons come from one `Button`, edit that one.

### 2. Choose surfaces

An effect reads as special only next to calm surfaces. When everything is glass or everything glows, nothing stands out and the page gets slow. Pick the few surfaces that deserve it, and leave tables, long text, dense forms and nested cards plain. If the user names the surfaces, use theirs.

Check that the style can work there at all:

| Style | Needs | Read |
|---|---|---|
| Glassmorphism, liquid glass | Something varied behind the surface. Over a flat colour, blur is invisible | `references/glass.md` |
| Claymorphism | Large radii, tinted surfaces, room for shadows | `references/soft.md` |
| Neumorphism | Surface the same colour as the page, mid-light or mid-dark (never pure white or black) | `references/soft.md` |
| Neubrutalism | Solid fills, tolerance for loud borders | `references/brutal.md` |
| Future medieval (gothic + sci-fi, "mediaval", cyber gothic) | A dark page, or agreement to darken it; a product that can carry a loud look | `references/medieval.md` |
| Gradient border, glow, aurora, grain | Usually a dark or quiet page, and one focal point | `references/light.md` |
| Any button work | A full set of states | `references/buttons.md` |

Read only the files for the styles involved. If the page lacks what the style needs, say so and offer the smallest fix (for example, a soft gradient behind the glass) instead of applying an effect nobody can see.

One main style per page. Buttons follow that style; a clay button on a glass card looks like two websites.

### 3. Plan, then wait

Write 3–6 lines: which surfaces change and to what, what deliberately stays, anything that must be added (such as a backdrop), and any risk. Then wait for a yes.

Skip the wait when the request already settles both the style and the surfaces ("make the pricing cards glass"), when the user said to go ahead, or when nobody can answer. State the plan in a line or two and continue.

### 4. Apply

- **Define the effect once.** Put its values in variables next to the project's existing ones (`--glass-bg`, `--clay-shadow`), built from the project's own palette. Then the user can tune the whole look in one place, and dark mode only needs the variables overridden.
- **Keep the markup.** Prefer changing classes and CSS, and use `::before`/`::after` for extra layers. Keep ids, handlers, ARIA attributes, form names and class names that scripts use.
- **Don't add libraries** for surface effects; they are plain CSS. For motion, use what the project has or the small helpers in `assets/motion.js`; ask before adding anything bigger.
- **Unsure how a pattern should feel?** `preview/effects-demo.html` shows ten of them working; open it for the user to choose from.
- **When swapping, remove before adding.** Old borders, blurs, translucent fills and glows left under the new style are the commonest reason a swap looks muddy. Search for the survey patterns again afterwards.

### 5. Protect usability

These effects fail in predictable ways, so handle each one:

- **Contrast.** Text needs 4.5:1 (3:1 when at least 24px, or 18.66px bold). On a translucent surface, measure against the lightest *and* darkest thing that can sit behind it:
  ```
  node <plugin>/scripts/contrast.mjs --text "#fff" --layer "rgba(15,23,42,.55)" --bg "#f8fafc" --bg "#0ea5e9"
  ```
  If it fails, make the surface more opaque before touching the text colour. That keeps the brand colours intact.
- **Focus.** Draw `:focus-visible` with `outline`. An effect's `box-shadow` silently overwrites shadow-based focus rings, and Windows high-contrast mode removes shadows altogether.
- **Edges without shadows.** High-contrast mode removes shadows, so soft styles lose their shape. Add `@media (forced-colors: active) { .x { border: 1px solid; } }`. Don't use a permanent transparent border for this: inner shadows start inside it and leave a visible line around the edge.
- **Motion.** Hover and press stay between 100 and 250 ms and animate `transform` and `opacity`. Turn movement off under `prefers-reduced-motion`. Don't animate `backdrop-filter` or blur: the browser repaints the area every frame.
- **Dark mode.** If the project has it, set the variables for it too. White highlights and black shadows don't carry over unchanged.

### 6. Verify by looking

CSS that reads correctly can still look wrong. If a browser tool is available, view the page before and after, at desktop and phone width, and in both themes if there are two. If there is no browser tool, a headless browser screenshot works as well (`msedge --headless --screenshot=out.png --window-size=1440,900 file.html`). Check:

- Is the effect visible, and does it look like the style that was asked for?
- Is all text readable, including muted text, placeholders and disabled controls?
- Are shadows clipped by an `overflow: hidden` parent, or running into neighbours?
- Did anything move that shouldn't have?
- Do hover, focus, active and disabled each look different?

Fix what you find, then look again. If you couldn't view it, say so instead of implying you did.

### 7. Report

Keep it short: what changed and in which files, what was left alone and why, which variables to edit to make it stronger or softer, and what wasn't checked.

## In a project that uses the kit

- **Look for a ready part first**: `references/kit-parts.md` lists the kit components that already do an effect. Copy one with `node <plugin>/kit/scripts/add.mjs <id> --to <project>/src` instead of writing it again.
- **Build effect variables from the tokens** (`--surface`, `--line`, `--primary`, `--fg-muted`), and take durations and curves from `lib/motion.ts`.
- **Record the style in `ui-plan.md`** with the surfaces it covers. The anti-slop rules remove glass, glow and coloured shadows by default; a recorded choice by the user is the exception, and without the note a later review will treat it as a mistake.
- Heroes, route changes and pinned scroll sequences go through motion mode.
