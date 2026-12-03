# Style directions

Pick one direction per product and hold it everywhere. Offer 2–3 that fit the brief, each with a palette, a font pairing and a radius, shown in the preview before deciding.

| Direction | Feels like | Palette starting points | Fonts (display / body / mono) | Radius | Motion budget |
|---|---|---|---|---|---|
| Editorial | Magazine, studio, portfolio | ink-paper, cedar-smoke, snow-country | Instrument Serif / Inter / Geist Mono | 0–4px | Text choreography in hero, quiet reveals |
| Product SaaS | Calm, precise tool | graphite, harbor-dawn, low-tide | Geist / Geist / Geist Mono | 8px | Product-demo hero, snappy UI |
| Technical | Terminal, infra, dev tools | terminal, moon-haze, shrine-gate | Space Grotesk / Space Grotesk / IBM Plex Mono | 0–4px | Scanline/ASCII textures, data ticking |
| Warm consumer | Friendly, food, wellness | clay, persimmon-haze, autumn-ridge, yuzu-grove | Fraunces / DM Sans | 12–16px, pill buttons | Soft springs, photo hero |
| Data dense | Ops, finance, CRM | ocean-slate, sage-horizon, kelp-forest | Manrope / Manrope / JetBrains Mono | 4–8px | Almost none; transitions only |
| Expressive dusk | Launches, events, AI products | indigo-hour, kyoto-dusk, fuji-morning, red-horizon, plum-ember | Bricolage Grotesque / Figtree | 12px | Gradient/texture hero, one scroll moment |

Matching business to intensity (from taste-skill's approach): software, gaming and tech can carry shaders, textures and scroll-driven moments; services, places, clinics, food and finance get photographs, type and flat colour.

## Extracting a direction from a reference

When the user shows a site they like, describe its design system in 5–6 sentences: palette (hex approximations), type hierarchy, border/card treatment, spacing density, overall mood (e.g. "editorial minimal", "dark glass", "neo-brutalist"). Then map it to the closest row above and to kit tokens. For images, `ui-style-extract` does this end to end.

## Restyle prompts that work

- Editorial & refined: serif headers, generous whitespace, near-white canvas, hairline rules instead of cards.
- Technical & systematic: dense layout, monospace metadata, visible grid lines, square corners.
- Warm & approachable: soft tinted cards, pill buttons, rounded corners, photography.
