# Anti-slop checklist

Run this before calling any page done. Every "no" is a fix, not a note.

## Content
- [ ] Real copy from the brief. No "Lorem", "Acme", "John Doe", "Feature 1/2/3", invented testimonials, fake logos or made-up addresses/street numbers.
- [ ] Real images or deliberate neutral blocks. No hotlinked stock photos left from kit defaults (`demo-images` tag).
- [ ] Numbers look like real data (not 99.9% / 10x / 24/7 everywhere).

## Clutter (the fastest tell of generated UI)
- [ ] No decorative chips, status badges or "NEW" pills that carry no meaning.
- [ ] No widget the user didn't ask for (fake search, fake notifications, random avatars stacks).
- [ ] One primary action per screen. Secondary actions are visibly secondary.
- [ ] No card inside a card inside a card. Use spacing and hairlines.
- [ ] No icon on every heading or bullet.

## Visual system
- [ ] One palette, one font pairing, one radius scale, everywhere.
- [ ] No gradient soup: gradients only in hero/background moments and the generated `--gradient-*`.
- [ ] No purple-blue default gradient unless the palette is literally that.
- [ ] Equal left/right content edges; sections align to one container width.
- [ ] Headline tracking tightened, body ≤ 65ch, numbers tabular.

## Motion
- [ ] At most one hero moment and one or two deliberate motion moments per page.
- [ ] Nothing animates on every section by default "because it can".
- [ ] Frequent/keyboard actions have no animation.

## Quality gate (verify in a real browser)
- [ ] Light and dark both checked.
- [ ] 375px and 1440px; no horizontal scroll.
- [ ] Keyboard: tab order, visible focus, Esc closes overlays.
- [ ] `prefers-reduced-motion: reduce` removes movement, keeps fades.
- [ ] No console errors; no layout shift on load (reserve space for images, fonts, late data).
