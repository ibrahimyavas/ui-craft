# Feel: perceived speed, fine detail, mobile

Contents: 1 Perceived speed · 2 Fine detail · 3 Mobile · 4 Final polish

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

## 4. Final polish

Before going live, with the screen open:

1. **Fewer alignment lines.** Count the different left edges down the page. Aim for two or three, and move strays onto them.
2. **24fps or more.** Nothing visibly stutters; 60fps is the aim. Test with the CPU slowed down.
3. **One hue for all shades.** Greys, borders and surfaces share the hue of the main neutral: `oklch(L C <same hue>)`, changing only lightness and a little chroma. Status colours are the exception.
4. **Buttons on one line.** Shorten the label first, then `white-space: nowrap`. Check the longest translation; on a narrow phone wrapping beats overflow.
5. **Eased gradients.** Three to five stops instead of two where a gradient fades out (`.scrim` in `terms.md`), or `linear-gradient(in oklch, …)` between colours to avoid a grey middle.
6. **Slashed zeros in code.** `code, pre, .id { font-variant-numeric: slashed-zero tabular-nums; }`; the font must have them.
7. **Fade overlaps as a group.** Put `opacity` on the parent of overlapping items. Fading each one shows the ones below through it.
8. **Highlights stick out.** The highlighted item is clearly different, and its background reaches past the text (`margin-inline: -12px; padding-inline: 12px`) so the text keeps its alignment.
9. **The project's own system.** Every colour, size, radius and shadow comes from its tokens. Search for raw values.
10. **Focus ring stays.** No `outline: none` without a visible `:focus-visible` replacement.
11. **No thin small text.** Under 18px, weight 400 or more; on dark backgrounds avoid 300 at any size below a title.
12. **Urgency in words.** "Ends tonight at 23:59" rather than red banners, blinking or countdowns. Only if it's true.
13. **`svh` for full screens.** `min-height: 100vh; min-height: 100svh;` so the button isn't under the phone's address bar.
14. **Tinted shadows on colour.** On a coloured surface use a darker shade of it: `color-mix(in oklch, var(--surface) 40%, black)` at 25–40% opacity, not plain black.
15. **Hang the quote marks.** `blockquote { text-indent: -.45em; }` when it starts with `“`, plus `hanging-punctuation: first` for Safari inside `@supports` (then `text-indent: 0`). Leave room on phones.
