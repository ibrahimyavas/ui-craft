---
name: ui-motion
description: Design and build animated heroes and transitions for React + Tailwind sites - text choreography heroes, gradient/texture backgrounds (the user's 20 textures), image/media heroes, live product-demo heroes, page/route transitions (View Transitions API with Motion fallback), scroll-driven section transitions, and element enter/exit animations, all on named motion presets; can also hand the same hero to the video skill for an MP4. Asks first, writes a choreography plan and waits for approval before coding. Use when the user asks for an animated hero, intro animation, page transition, scroll animation, reveal, parallax, motion polish or "make it feel alive". Turkish triggers - animasyonlu hero, hero animasyonu, giriş animasyonu, sayfa geçişi, geçiş efekti, kaydırma animasyonu, scroll animasyonu, paralaks, hareket, animasyon ekle.
---

# ui-motion

Motion with a reason, on one vocabulary. Everything uses the presets in `kit/src/lib/motion.ts`; nothing is improvised.

`<plugin>` = two folders above this skill's base directory.

## 1. Ask (one AskUserQuestion round; skip what the request already answers)

1. **Hero type** (single): Metin koreografisi · Gradyan/doku arka plan · Görsel/medya · Ürün/arayüz demosu. Combinations allowed only as lead + decoration (e.g. text over texture).
2. **Transitions** (multi): Sayfa/route · Kaydırmalı bölüm · Öğe giriş/çıkış · none.
3. **Intensity** (single): Sakin (reveals + one hero moment) · Dengeli (+ one scroll moment, page transitions) · İfadeli (texture/demo hero, parallax, pinned scroll story; marketing pages only). Gates are enforced per `references/motion-presets.md`. Match the business: calm for services, finance, health; expressive allowed for software, gaming, launches.
4. **Video** (single): MP4 de üretilsin mi? (Evet → `references/video-handoff.md` at the end.)

Show `preview/motion-preview.html` so the user can see the four hero types, the presets and all 20 textures moving before choosing. Serve it with `node <plugin>/scripts/serve.mjs` and open `http://localhost:4319/skills/ui-motion/preview/motion-preview.html` (relative CSS needs http, not file://).

If ui-build already decided palette/fonts for this site (its `ui-plan.md`), reuse them; otherwise run ui-build's decision round first. Motion choices are per site too: ask these questions for every new site, never reuse another site's answers.

## 2. Choreography plan, then wait

For each motion moment write the table from `references/hero-recipes.md` (element, role Lead/Support/Decoration/Still, start, duration, from-state, preset) plus: why it moves, what happens under reduced motion, and where it pauses. Put it in plan mode (`EnterPlanMode`/`ExitPlanMode`), the `writing-plans` skill, or `ui-plan.md`. **No code before approval.**

## 3. Build

1. Copy presets and hooks the first time: `kit/src/lib/motion.ts` → `src/lib/motion.ts`, `kit/src/hooks/use-view-transition.ts` → `src/hooks/` (only if page transitions are in scope). `npm i motion` only if a recipe uses Motion.
2. Heroes: `references/hero-recipes.md`. Ready kit parts: `expressive/text/split-headline` (`SplitHeadline`, `HeroRise`) and `expressive/backgrounds/gradient-texture-background`; copy with `node <plugin>/kit/scripts/add.mjs <id> --to <project>/src`. Textures: `references/textures.md`. Palette gradients come from `palette-to-theme.mjs` (`--gradient-<slug>`).
3. Page transitions: `references/page-transitions.md`.
4. Scroll: `references/scroll-transitions.md` (kit `useReveal` first, CSS scroll timelines second, Motion third).
5. Enter/exit: `references/enter-exit.md` (kit Radix components first).
6. Rules for all of it: `references/motion-presets.md`.

## 4. Verify (in the browser pane, not by reading code)

- Load the page cold: headline painted by ~150ms, whole hero done by 1.2s, no layout shift, nothing blocks clicks during the sequence.
- Replay transitions quickly several times (retrigger test): nothing sticks half-visible.
- Emulate `prefers-reduced-motion: reduce`: movement gone, fades remain, loops static, pinned scroll unpinned.
- Scroll the texture/canvas hero off-screen: its animation pauses.
- 375px and 1440px; 4× CPU throttle if available: no dropped frames on transform/opacity-only animations.
- Console clean; `npx tsc --noEmit` passes.

## 5. Video (if asked)

Follow `references/video-handoff.md`: hand the approved choreography to the `video` skill with its brief pre-filled.

## Hard limits

- Max one hero moment + one or two other motion moments per page.
- Only `transform` and `opacity` (plus small blur/clip-path) animate.
- No animation on keyboard-triggered or high-frequency UI.
- Hero headline never waits behind an animation; canvas/texture loops pause off-screen.
- Reduced motion is always handled.

## References
- `references/motion-presets.md` — when to animate, tool choice, timings, choreography roles, reduced motion, performance
- `references/hero-recipes.md` — the four hero types with code
- `references/textures.md` — the 20 textures and how to use them
- `references/page-transitions.md` — View Transitions, React Router / Next.js, Motion fallback
- `references/scroll-transitions.md` — reveal, CSS scroll timelines, Motion sticky stories
- `references/enter-exit.md` — presence, layout, crossfades
- `references/video-handoff.md` — brief for the video skill
- `preview/motion-preview.html` — live gallery for choosing
