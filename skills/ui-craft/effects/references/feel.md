# Feel: perceived speed, fine detail, mobile

Contents: 1 Perceived speed · 2 Fine detail · 3 Mobile

For failure states, long text, translations and slow networks, see also **harden** and **adapt** in `../refine/references/verbs.md`.

Use as a checklist: go through the screen, list what applies, fix that. Most screens need five or six of these, not all.

## 1. Perceived speed (UX)

These change behaviour, so name them in the plan.

| Principle | Do | Don't |
|---|---|---|
| **Labor illusion** | Show the real steps while working: "37 of 40 airlines checked" | Invent steps or add delay. If the backend gives no progress, name the one thing it is doing |
| **0.1 second rule** | Every tap or save changes something visible within 100ms: pressed state, "Saving…", a tick | Wait for the server before reacting |
| **Uncertain waits** | Known length: progress bar and time left. Unknown: say what is happening, and after about 10s that it's taking longer | An endless spinner; a bar that sticks at 99% |
| **Optimistic UI** | Show the result at once, mark it pending, roll back with a message and retry if it fails | Use it for payments, bookings, deletion or anything hard to undo |
| **Skeletons** | For content loads over ~300ms, placeholders with the final layout's sizes, so nothing jumps | Flash a skeleton for 50ms |
| **Inline validation** | Check on leaving the field, then live while the user corrects it; tick when valid | Show red on the first keystroke, or signal by colour alone. Link the message with `aria-describedby` and set `aria-invalid` |
| **Postel's law** | Accept spaces, dashes, +90, lower case; normalise when leaving the field (`6045550142` → `(604) 555-0142`, `05321234567` → `0532 123 45 67`) | Reformat while typing if the caret jumps; reject input you could have understood |
| **Default effect** | Preselect the option most people choose, and make changing it easy | Preselect marketing consent, extras that cost money, or the dearest plan to push it |
| **Progressive disclosure** | 3–4 common actions visible, the rest under "More" | Hide the primary action, or something needed on every visit |
| **Recognition over recall** | Recent searches and suggestions when the search box gets focus, with a way to clear them | Show recent searches for sensitive topics or on shared devices |

## 2. Fine detail

1. **One light.** All shadows and highlights come from one direction. Search every `box-shadow`: mixed signs on the x-offset mean two suns.
2. **Curly quotes.** `“ ”` and `’` in visible text. Leave code, attributes, inputs and data alone.
3. **Optical centre.** Play triangles move right by about 1/12 of their width; an icon beside a label usually needs slightly less padding on the icon's side; capitals often need 1px down. Judge at 200% zoom.
4. **Three sizes.** Build a view from three text sizes (title, body, small) and use weight and colour for the rest. A hero title may be a fourth.
5. **Crossfades.** When content swaps in place, overlap the old and new for 150–250ms instead of cutting. Stack both in one grid cell so the height doesn't jump.
6. **Text-aligned.** Text, icons and cards share the same left edge. Compare the header logo, the title and the first card: they should start on one line.
7. **No orphans.** `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs.
8. **One radius.** One scale (for example 6/10/16) from one variable; inner radius = outer radius minus padding.
9. **Short slides.** Elements enter from 8–16px away, not 100px.
10. **Soft dark.** Page around `#0e1013`, text around `#e8e8e6`. Lift surfaces by lightness, since shadows barely show on dark. Then recheck contrast.

## 3. Mobile

Check at 360–390px wide, and with the on-screen keyboard in mind.

1. **Input zoom.** iOS zooms when a focused field is under 16px: `@media (pointer: coarse) { input, select, textarea { font-size: max(16px, 1em); } }`. Don't use `maximum-scale=1`; it blocks people who need to zoom.
2. **Sideways scroll.** Find the culprit instead of hiding it:
   ```js
   [...document.querySelectorAll("*")].filter(e => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
   ```
   Usual causes: `100vw`, fixed widths, long words (`overflow-wrap: anywhere`), flex children without `min-width: 0`, wide tables (give them their own scroll box).
3. **Hover-only menu.** Open on click or tap and by keyboard, with `aria-expanded`. Hover may be an extra under `@media (hover: hover)`.
4. **Banners.** Cookie, app and promo bars together stay under about a quarter of the screen, one at a time, each dismissible.
5. **Squeezed CTAs.** Below ~420px stack them at full width, main action first, at least 44px high; let long labels wrap or shorten the padding, never the text size.
6. **Stuck popup.** `max-height: calc(100dvh - 32px); overflow: auto;` with the close button in a `position: sticky` header. Escape and tapping outside also close it. A `<dialog>` with `showModal()` handles focus for you.
