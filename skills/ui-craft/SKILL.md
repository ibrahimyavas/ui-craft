---
name: ui-craft
description: One skill for web UI work - build pages, sections, dashboards and components in React + Tailwind from the user's 348-part kit; animate heroes, page and scroll transitions; add, repair or swap surface effects (buttons, glassmorphism, claymorphism, neumorphism, neubrutalism, future medieval, glow) in any HTML/CSS, Tailwind or React page; review, refine, polish, fix mobile and check launch readiness; turn a screenshot or URL into the user's system; draw SVG diagrams. Use for any request to design, build, restyle, animate, audit or finish a web interface, even if it only says it looks flat, slow or AI-made. Turkish triggers - arayüz yap, landing page, dashboard, tema, animasyon ekle, sayfa geçişi, efekt ekle, buton efekti, cam efekti, kil efekti, gotik, arayüzü incele, sadeleştir, son rötuş, mobilde bozuk, canlıya hazır mı, ekran görüntüsünden yap, diyagram, akış şeması.
---

# ui-craft

One skill, seven modes. This file picks the mode; each mode's `guide.md` holds the instructions. Read only the guide you need, then only the references it points to.

`<skill>` = the folder this file is in. Everything the skill needs is inside it: the modes, `kit/` and `scripts/` (Node 18 or later, no installation). Paths that start with `kit/` or `scripts/` are relative to `<skill>`. Inside a guide or reference, relative paths such as `references/x.md` start from that mode's own folder.

## Pick the mode

| The user wants | Mode | Read |
|---|---|---|
| A new page, section, dashboard, component or theme | **build** | `build/guide.md` |
| An animated hero, page or scroll transitions, choreographed motion | **motion** | `motion/guide.md` |
| A surface look or button effect added, repaired or swapped; a named effect, micro-interaction, hero, gallery, portfolio, menu, CTA or footer pattern; "feels slow"; broken on phones | **effects** | `effects/guide.md` |
| An audit, a critique, "why does this look bad?", "does it look AI-made?" | **review** | `review/guide.md` |
| "Is it ready to go live?", "what's missing?" | **review**, launch check | `review/references/launch.md` |
| An existing screen bolder, calmer, simpler, sturdier, clearer or polished | **refine** | `refine/guide.md` |
| An image, mockup or URL turned into their own system | **extract** | `extract/guide.md` |
| A diagram, flow, timeline, org chart or 2x2 | **diagram** | `diagram/guide.md` |

When two fit:
- **effects or refine?** Refine stays inside the look the site already has. Effects brings in a new material or a named effect.
- **effects or motion?** One effect on an existing element is effects. A hero, a route change or a sequence that needs timing is motion, which takes named patterns from `effects/references/showcase.md`.
- **effects or review?** If the user names what is wrong, fix it (effects or refine). If they ask what is wrong, review.
- Several at once: do them in the order build → effects → motion → refine → review, with one plan covering all of them.

Say in one line which mode you're using, then follow its guide.

## Does the project use the kit?

Look for the kit's `tokens.css`, a `theme.css` made from it, or `ui-plan.md`.

- **Yes**: use its tokens, components and motion presets, and record new decisions in `ui-plan.md`.
- **No**: effects, review, refine and diagram still work on plain HTML/CSS, Tailwind or React. Use the project's own variables and conventions in place of kit tokens, and skip steps that copy kit parts. Don't bring in the kit unless the user agrees; build and extract are the modes that need it.

## No kit in this copy?

The light package for chat apps leaves the component kit out. If `<skill>/kit/scripts/add.mjs` doesn't exist:

- Write components yourself, following `build/references/components.md`, and skip every "copy from the kit" step, `kit-catalog.md` and "give back to the kit".
- Token values are in `kit/src/styles/tokens.css`. The motion presets, font pairings and page-transition hook are in `kit/src/lib/motion.txt`, `kit/src/lib/theme.txt` and `kit/src/hooks/use-view-transition.txt`; save what you need with a `.ts` ending.
- Say once that the ready components are only in the full version.

## Different assistants, same steps

This skill runs in Claude, Codex, ChatGPT, Gemini CLI, Antigravity and the Gemini app. Their tools differ, so read the steps like this:

| A step says | With the tool | Without it |
|---|---|---|
| Ask | Your question tool | Ask in chat with numbered options, then stop and wait |
| Write a plan, wait for approval | Your plan mode | Put the plan in chat (or `ui-plan.md`) and wait for a yes |
| Look in the browser | Your built-in browser or a headless one | Give the user the file, say what to look at, and state that you haven't seen it |
| Run a script | Your terminal or code runner | Do the check by hand using the reference, and say it wasn't run |
| Edit project files | Edit them | Return complete files or clearly marked replacements |
| Use another skill (`video`, `diagram-design`…) | If it's installed | Skip it, use the fallback in the guide |

## Rules every mode shares

- **Reply in the user's language**, in plain words.
- **Plan, then wait for a yes**, unless the request already settles what and where. Each guide says how much plan it needs.
- **Stay in scope.** Mention other problems you see; don't fix them unasked.
- **No invented facts**: no made-up numbers, logos, reviews, addresses or legal text.
- **Accessibility never gets worse**: text 4.5:1 (3:1 when large), visible keyboard focus, labels, reduced motion.
- **Look at the result** in a real browser at phone and desktop width, light and dark if both exist. If that wasn't possible, say so.
- **Report** what changed, what was left alone and what wasn't checked.
