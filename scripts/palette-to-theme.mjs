#!/usr/bin/env node
// Turns a 5-stop palette into kit token overrides (light + dark), contrast-checked.
//
//   node scripts/palette-to-theme.mjs --list
//   node scripts/palette-to-theme.mjs indigo-hour                 # scoped: :root[data-palette="indigo-hour"]
//   node scripts/palette-to-theme.mjs indigo-hour --default       # unscoped: becomes the app's :root theme
//   node scripts/palette-to-theme.mjs all > palettes.css          # every palette, scoped
//   node scripts/palette-to-theme.mjs --hex "#112233,#334455,#5577aa,#aabbcc,#f0f4f8" --name mine --default
//
// Output is a CSS file to import after kit tokens.css. It also defines --gradient-<slug> and
// --texture-<slug> (a name; see motion mode references/textures.md for the CSS of each texture).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAL_DIR = path.join(ROOT, "skills", "ui-craft", "build", "palettes");

/* ---------- palettes ---------- */
function loadPalettes() {
  const out = [];
  for (const dir of ["user", "presets"]) {
    const d = path.join(PAL_DIR, dir);
    if (!fs.existsSync(d)) continue;
    for (const f of fs.readdirSync(d).filter((x) => x.endsWith(".json"))) {
      const j = JSON.parse(fs.readFileSync(path.join(d, f), "utf8"));
      for (const p of j.palettes) out.push({ ...p, group: dir, approximate: !!j.approximate });
    }
  }
  return out;
}

/* ---------- color math ---------- */
const rgb = (h) => { h = h.replace("#", ""); if (h.length === 3) h = [...h].map((c) => c + c).join(""); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const hex = (a) => "#" + a.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
const lum = (h) => { const c = rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// Chroma (max - min), not HSL saturation: HSL rates pale pastels and near-blacks as "saturated",
// which picked muddy primaries (e.g. Clay's #EBCFB6 instead of its terracotta #C46A3C).
const sat = (h) => { const [r, g, b] = rgb(h).map((v) => v / 255); return Math.max(r, g, b) - Math.min(r, g, b); };
const alpha = (h, a) => { const [r, g, b] = rgb(h); return `rgb(${r} ${g} ${b} / ${a})`; };

/** Push `c` toward `toward` until it reaches `min` contrast against `bg`. */
function ensure(c, bg, min, toward) {
  let t = 0, out = c;
  while (cr(out, bg) < min && t < 1) { t += 0.04; out = mix(c, toward, t); }
  return out;
}

function tokens(stops, mode) {
  const sorted = [...stops].sort((a, b) => lum(a) - lum(b));
  const dark = sorted[0], light = sorted[4];
  const L = mode === "light";
  const ink = L ? "#000000" : "#ffffff";
  // Canvas carries only a whisper of the palette; colour lives in primary, charts and gradients.
  const canvas = L ? mix(light, "#ffffff", 0.82) : mix(dark, "#000000", 0.45);
  const surface = L ? mix(light, "#ffffff", 0.94) : mix(canvas, light, 0.05);
  const fg = ensure(L ? mix(dark, "#000000", 0.3) : mix(light, "#ffffff", 0.6), canvas, 12, ink);
  const fgBody = ensure(mix(fg, canvas, 0.15), canvas, 9, ink);
  const fgMuted = ensure(mix(fg, canvas, 0.5), canvas, 4.5, ink);
  const fgSubtle = ensure(mix(fg, canvas, 0.66), canvas, 3, ink);

  // Primary: the most saturated stop that can reach 3:1 on the canvas without losing its hue.
  const bySat = [...stops].sort((a, b) => sat(b) - sat(a));
  let primary = bySat.map((c) => ensure(c, canvas, 3, ink)).find((c, i) => cr(c, canvas) >= 3 && sat(c) > 0.12 && i < 3) ?? fg;
  if (!L) primary = ensure(primary, canvas, 4.5, "#ffffff");
  // Label on the primary button must reach 4.5:1; deepen (light) or lift (dark) the primary until it does.
  let primaryFg = cr(primary, "#ffffff") >= cr(primary, "#111111") ? "#ffffff" : "#111111";
  if (cr(primaryFg, primary) < 4.5) primary = ensure(primary, primaryFg, 4.5, primaryFg === "#ffffff" ? "#000000" : "#ffffff");

  // Chart series: stops ordered so neighbours differ in lightness, each nudged to 2:1 on the canvas.
  const chart = [0, 2, 4, 1, 3].map((i) => ensure(sorted[i], canvas, 2, ink));

  return {
    "--canvas": canvas,
    "--canvas-subtle": mix(canvas, fg, L ? 0.03 : 0.04),
    "--surface": surface,
    "--surface-muted": mix(surface, fg, 0.025),
    "--surface-hover": mix(surface, fg, L ? 0.05 : 0.07),
    "--fg": fg,
    "--fg-body": fgBody,
    "--fg-muted": fgMuted,
    "--fg-subtle": fgSubtle,
    "--line": mix(canvas, fg, L ? 0.1 : 0.13),
    "--line-strong": mix(canvas, fg, L ? 0.18 : 0.22),
    "--primary": primary,
    "--primary-hover": L ? mix(primary, "#000000", 0.15) : mix(primary, "#ffffff", 0.18),
    "--primary-fg": primaryFg,
    "--ring": alpha(primary, L ? 0.22 : 0.3),
    "--chart-ink": fgBody,
    "--chart-1": chart[0], "--chart-2": chart[1], "--chart-3": chart[2], "--chart-4": chart[3], "--chart-5": chart[4],
    _check: { fg: cr(fg, canvas), muted: cr(fgMuted, canvas), primary: cr(primary, canvas), onPrimary: cr(primaryFg, primary) },
  };
}

function block(selector, t) {
  const lines = Object.entries(t).filter(([k]) => !k.startsWith("_")).map(([k, v]) => `  ${k}: ${v};`);
  const c = t._check;
  return `${selector} {\n  /* contrast on canvas: fg ${c.fg.toFixed(1)}, muted ${c.muted.toFixed(1)}, primary ${c.primary.toFixed(1)}; on primary ${c.onPrimary.toFixed(1)} */\n${lines.join("\n")}\n}\n`;
}

function css(p, asDefault) {
  const scope = asDefault ? ":root" : `:root[data-palette="${p.slug}"]`;
  const darkScope = asDefault ? `:root[data-theme="dark"]` : `:root[data-palette="${p.slug}"][data-theme="dark"]`;
  let out = `/* ${p.name}${p.approximate ? " (approximate hex, confirm with the owner)" : ""} · texture: ${p.texture} */\n`;
  out += `:root {\n  --gradient-${p.slug}: linear-gradient(180deg, ${p.stops.map((s, i) => `${s} ${i * 25}%`).join(", ")});\n  --texture-${p.slug}: "${p.texture}";\n}\n`;
  out += block(scope, tokens(p.stops, "light"));
  out += block(darkScope, tokens(p.stops, "dark"));
  return out;
}

/* ---------- cli ---------- */
const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const val = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : undefined; };
const all = loadPalettes();

if (flag("--list") || !args.length) {
  for (const p of all) console.log(`${p.group.padEnd(8)} ${p.slug.padEnd(16)} ${p.texture.padEnd(14)} ${p.stops.join(" ")}`);
  process.exit(0);
}
let chosen;
if (val("--hex")) {
  const stops = val("--hex").split(",").map((s) => s.trim());
  if (stops.length !== 5) { console.error("--hex needs exactly 5 colors"); process.exit(1); }
  chosen = [{ slug: val("--name") ?? "custom", name: val("--name") ?? "Custom", texture: val("--texture") ?? "none", stops }];
} else {
  const slug = args.find((a) => !a.startsWith("--"));
  chosen = slug === "all" ? all : all.filter((p) => p.slug === slug);
  if (!chosen.length) { console.error(`Unknown palette "${slug}". Use --list.`); process.exit(1); }
}
// Optional radius multiplier, same scale as kit lib/theme.ts (0 square · 1 default · 2 very round).
let radiusCss = "";
if (val("--radius") !== undefined) {
  const m = Number(val("--radius"));
  if (!Number.isFinite(m) || m < 0 || m > 3) { console.error("--radius takes a number from 0 to 3"); process.exit(1); }
  const RADII = { "--radius-sm": 0.25, "--radius-md": 0.375, "--radius-lg": 0.5, "--radius-xl": 0.75, "--radius-2xl": 1 };
  radiusCss = `\n/* radius multiplier ${m} */\n:root {\n${Object.entries(RADII).map(([k, v]) => `  ${k}: ${+(v * m).toFixed(3)}rem;`).join("\n")}\n}\n`;
}
process.stdout.write(`/* Generated by ui-craft scripts/palette-to-theme.mjs. Import after kit tokens.css. */\n\n` + chosen.map((p) => css(p, flag("--default") && chosen.length === 1)).join("\n") + radiusCss);
