#!/usr/bin/env node
// WCAG contrast of text on stacked translucent layers over one or more backdrops.
// Usage: node contrast.mjs --text "#fff" [--layer "rgba(15,23,42,.55)"]... --bg "#f8fafc" [--bg ...] [--min 4.5]
// Layers are listed bottom to top. Accepts hex, rgb(), hsl(), oklch(), white, black.
// Exit code: 0 = every backdrop passes, 1 = at least one fails, 2 = bad input.

const clamp = (v) => Math.min(1, Math.max(0, v));
const part = (s, scale = 1) => (s.endsWith("%") ? parseFloat(s) / 100 : parseFloat(s) / scale);

function parse(input) {
  const s = input.trim().toLowerCase();
  if (s === "white") return [1, 1, 1, 1];
  if (s === "black") return [0, 0, 0, 1];
  let m = s.match(/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/);
  if (m) {
    const h = m[1].length < 6 ? [...m[1]].map((c) => c + c).join("") : m[1];
    const n = h.match(/../g).map((x) => parseInt(x, 16) / 255);
    return [n[0], n[1], n[2], n[3] ?? 1];
  }
  m = s.match(/^(rgb|hsl|oklch)a?\(([^)]+)\)$/);
  const p = m?.[2].split(/[\s,/]+/).filter(Boolean);
  if (!p || p.length < 3 || p.length > 4) throw new Error(`Cannot read colour: ${input}`);
  const a = p[3] === undefined ? 1 : clamp(part(p[3]));
  let rgb;
  if (m[1] === "rgb") rgb = p.slice(0, 3).map((x) => clamp(part(x, 255)));
  else if (m[1] === "hsl") {
    const h = parseFloat(p[0]), sat = parseFloat(p[1]) / 100, l = parseFloat(p[2]) / 100;
    const f = (n) => {
      const k = (((n + h / 30) % 12) + 12) % 12;
      return l - sat * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    };
    rgb = [f(0), f(8), f(4)];
  } else {
    const L = part(p[0]);
    const C = p[1].endsWith("%") ? part(p[1]) * 0.4 : parseFloat(p[1]);
    const h = ((parseFloat(p[2]) || 0) * Math.PI) / 180;
    const A = C * Math.cos(h), B = C * Math.sin(h);
    const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
    const q = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
    const z = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
    rgb = [
      4.0767416621 * l - 3.3077115913 * q + 0.2309699292 * z,
      -1.2684380046 * l + 2.6097574011 * q - 0.3413193965 * z,
      -0.0041960863 * l - 0.7034186147 * q + 1.707614701 * z,
    ].map((v) => { const c = clamp(v); return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055; });
  }
  if ([...rgb, a].some(Number.isNaN)) throw new Error(`Cannot read colour: ${input}`);
  return [...rgb, a];
}

const over = (top, base) => [0, 1, 2].map((i) => top[i] * top[3] + base[i] * (1 - top[3])).concat(1);
const lum = (c) => {
  const [r, g, b] = c.slice(0, 3).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const hex = (c) => "#" + c.slice(0, 3).map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("");

try {
  const opt = { layer: [], bg: [], min: 4.5 };
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 2) {
    const k = args[i].replace(/^--/, ""), v = args[i + 1];
    if (v === undefined || !["text", "layer", "bg", "min"].includes(k)) throw new Error(`Bad argument: ${args[i]}`);
    if (k === "layer" || k === "bg") opt[k].push(v);
    else opt[k] = k === "min" ? Number(v) : v;
  }
  if (!opt.text || !opt.bg.length || !(opt.min > 0)) throw new Error("Need --text and at least one --bg");
  let ok = true;
  for (const b of opt.bg) {
    const base = parse(b);
    if (base[3] < 1) throw new Error(`--bg must be opaque: ${b}`);
    const surface = opt.layer.reduce((acc, l) => over(parse(l), acc), base);
    const r = ratio(over(parse(opt.text), surface), surface);
    const pass = r >= opt.min;
    ok &&= pass;
    console.log(`${pass ? "PASS" : "FAIL"}  ${(Math.floor(r * 100) / 100).toFixed(2)}:1  (min ${opt.min})  backdrop ${b} -> surface ${hex(surface)}`);
  }
  process.exitCode = ok ? 0 : 1;
} catch (e) {
  console.error(e.message);
  process.exitCode = 2;
}
