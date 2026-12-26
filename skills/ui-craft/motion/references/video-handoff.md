# Video handoff (hero or transition → MP4)

When the user wants the hero or a transition as a video too, hand it to the user's `video` skill (Remotion) if it's installed; otherwise give the user the brief below as text. The skill runs its own brief and plan; your job is to pre-answer as much as possible so it asks little.

## Steps

1. Make sure the web version's choreography is approved (the table from `hero-recipes.md`).
2. Call the `video` skill with a brief that contains everything below. Tell the user its questions will mostly be pre-filled; it will still confirm format and studio folder.
3. Do not write Remotion code yourself here.

## Brief to pass

```markdown
Kaynak: ui-craft motion mode hero/geçiş, web sürümüyle birebir aynı koreografi.

- Amaç: Tanıtım / reklam   (ürün lansmanı, hero tanıtımı)
- Odak: Hareket ve ritim, Görsel tasarım
- Format: <Yatay 30–90 sn (web hero için önerilen) | Dikey 15–30 sn (sosyal medya kesiti)>
- Renk yoğunluğu: <palete göre: koyu/doygun gradyan → Canlı, nötr zemin + tek vurgu → Dengeli>
- Palet (marka rengi olarak kullan): <slug>, 5 durak <hex,hex,hex,hex,hex>; doku: <texture>
  Tema token'ları: canvas <hex>, fg <hex>, primary <hex>, primary-fg <hex>
- Fontlar: display <family>, body <family>, mono <family>
- Kaynaklar: <logo / ürün ekran görüntüleri / yok>
- Betimleme: <Tipografi odaklı (metin koreografisi) | Karma (ürün demosu / medya) | Görsel odaklı>
- Metinler: başlık "<...>", alt metin "<...>", CTA "<...>"

Koreografi (30 fps; ms → kare = ms × 0.03):
| Öğe | Rol | Başlangıç | Süre | Başlangıç durumu | Easing |
|---|---|---|---|---|---|
| Başlık kelimeleri | Lead | 0 kare | 18 kare | y 105% (maskeli) | cubic-bezier(0.23,1,0.32,1) |
| Alt metin | Support | 13 kare | 15 kare | opacity 0, y 16px | aynı |
| CTA | Support | 16 kare | 12 kare | opacity 0, y 16px | aynı |
| Arka plan dokusu | Decoration | 0 | sürekli | 24 sn'de %4 kayma | linear |

Video için ek: web'deki 1,2 sn giriş videoda 2–3 sn'ye uzatılabilir; sonunda CTA 1,5 sn sabit kalsın; döngü gerekiyorsa son kare ilk kareye eşlensin.
```

## Mapping notes

- Durations scale by ~2× for video: web hero budgets are tuned for impatience, video for legibility.
- Textures: Remotion renders the same CSS classes; copy `expressive/hero-motion.css` into the studio, but replace `tex-drift` with a frame-driven `interpolate()` translate so renders are deterministic.
- Product demos: the timeline `STEPS` from `hero-recipes.md` map directly to frame numbers.
