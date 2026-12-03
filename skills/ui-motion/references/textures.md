# Textures

The 20 textures from the user's gradient sheet, as CSS classes in `kit/src/components/expressive/hero-motion.css` (`.tex-<name>`), used by `GradientTextureBackground` (`texture="<name>"`). They are CSS approximations of the original artwork: lightweight, resolution-independent, no images to download.

| Texture | Family | Palette it came with | Feels | Good for |
|---|---|---|---|---|
| `hatching` | lines | Indigo hour | Etched, crafted | Editorial, launches |
| `flow-lines` | lines | Cedar smoke | Calm, horizontal rhythm | Wellness, writing tools |
| `engraving` | lines | Moss light | Banknote, botanical print | Finance, nature |
| `fluted-glass` | lines | Kelp forest | Frosted, architectural | Premium product |
| `crt-scanlines` | lines | Shrine gate | Retro screen | Gaming, dev tools |
| `wave-lines` | lines | Low tide | Water, motion | Travel, audio |
| `contour-bands` | lines | Fuji morning | Topographic | Maps, outdoors, data |
| `halftone` | dots | Red horizon | Print, pop | Media, events |
| `led-matrix` | dots | Aurora field | Display, signal | Hardware, live data |
| `hex-dots` | dots | Sage horizon | Technical, honeycomb | Infra, science |
| `ring-halftone` | dots | Harbor dawn | Soft print | Consumer, editorial |
| `triangle-dots` | dots | Yuzu grove | Playful, geometric | Food, kids, creative |
| `diamond-dots` | dots | Autumn ridge | Woven, textile | Fashion, craft |
| `bayer-dither` | dither | Persimmon haze | 1-bit, nostalgic | Indie, games, zines |
| `pixel-dither` | dither | Plum ember | Chunky pixels | Games, retro |
| `film-grain` | grain | Moon haze | Analog photo | Photography, film, luxury |
| `mezzotint` | grain | Tottori dunes | Sand, stipple | Travel, ceramics |
| `digits` | glyphs | Kyoto dusk | Data, counting | Analytics, fintech |
| `ascii` | glyphs | Snow country | Terminal, raw | Developer tools |
| `braille` | glyphs | Lantern dusk | Tactile, quiet | Accessibility, editorial |

## Using them

- One texture per page, on the hero or one feature band. Never behind body text.
- Strength: `textureOpacity` 0.35–0.7. Lines and glyphs read stronger than grain; start lower.
- Colour: the layer draws with `--tex-ink` (white at 55%) and `mix-blend-mode: overlay`, so it tints itself from the gradient. On very light gradients set `style={{ "--tex-ink": "rgb(0 0 0 / .35)" }}` on a wrapper or pick a darker palette end.
- Motion: `drift` (default on) slides the layer 4% over 24s, alternate; grain textures jitter in 4 steps. Both pause off-screen and stop under reduced motion. Turn drift off for data-dense products.
- Static use (cards, section dividers): `<div className="tex-layer tex-hatching absolute inset-0" />` inside a `relative` box that has the gradient.
- Need the exact artwork instead of the CSS approximation? Ask for the original asset (SVG/PNG) and use it as `background-image` on the same layer.
