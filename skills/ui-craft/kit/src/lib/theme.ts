import * as React from "react";
import { fontStack, googleFontsUrl, loadFont } from "./fonts";

/*
 * Theme engine. Settings -> one CSS block of token overrides, written to a <style> tag
 * and saved, so THEME_BOOT_SCRIPT can restore it before first paint. The same CSS is
 * what the studio exports.
 */

/* ---------------- color math ---------------- */

const hexToRgb = (hex: string) => {
  let h = hex.replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const rgbToHex = (rgb: number[]) => "#" + rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
export const mix = (a: string, b: string, t: number) => {
  const [x, y] = [hexToRgb(a), hexToRgb(b)];
  return rgbToHex(x.map((v, i) => v + (y[i] - v) * t));
};
const luminance = (hex: string) => {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};
const alpha = (hex: string, a: number) => {
  const [r, g, b] = hexToRgb(hex);
  return `rgb(${r} ${g} ${b} / ${a})`;
};

/* ---------------- accents ---------------- */

export interface AccentDef {
  id: string;
  label: string;
  /** Light-mode primary. Everything else is derived unless overridden. */
  hex: string;
  /** Optional hand-tuned dark-mode primary. */
  darkHex?: string;
}

export const ACCENTS: AccentDef[] = [
  { id: "ink", label: "Ink", hex: "#111111", darkHex: "#edebe6" },
  { id: "graphite", label: "Graphite", hex: "#3f4652", darkHex: "#c9ced8" },
  { id: "blue", label: "Harbor blue", hex: "#1f5f9e", darkHex: "#8cc4ea" },
  { id: "indigo", label: "Indigo", hex: "#4338ca", darkHex: "#a5b4fc" },
  { id: "violet", label: "Ink violet", hex: "#5646b0", darkHex: "#b3a8f0" },
  { id: "plum", label: "Plum", hex: "#86307a", darkHex: "#e1a6d6" },
  { id: "crimson", label: "Crimson", hex: "#b4173d", darkHex: "#f4a3b4" },
  { id: "terracotta", label: "Terracotta", hex: "#b04f27", darkHex: "#eaa17f" },
  { id: "amber", label: "Amber", hex: "#a35a00", darkHex: "#f2c46d" },
  { id: "olive", label: "Olive", hex: "#4d6b1f", darkHex: "#c2d993" },
  { id: "green", label: "Forest", hex: "#2f6b3a", darkHex: "#9fcb9a" },
  { id: "emerald", label: "Emerald", hex: "#047857", darkHex: "#6ee7b7" },
  { id: "teal", label: "Teal", hex: "#0f6e6e", darkHex: "#7dd3d0" },
];

function accentVars(hex: string, mode: "light" | "dark", darkHex?: string) {
  const primary = mode === "light" ? hex : darkHex ?? mix(hex, "#ffffff", 0.45);
  const hover = mode === "light" ? mix(primary, "#000000", 0.18) : mix(primary, "#ffffff", 0.2);
  const ink = mode === "light" ? "#ffffff" : mix(hex, "#000000", 0.82);
  const fg = contrast(primary, "#ffffff") >= 4.5 ? "#ffffff" : contrast(primary, ink) >= 4.5 ? ink : "#111111";
  return { "--primary": primary, "--primary-hover": hover, "--primary-fg": fg, "--ring": alpha(primary, mode === "light" ? 0.22 : 0.28) };
}

/* ---------------- canvas tones (OKLCH, from a hue and a strength) ---------------- */

export interface CanvasDef {
  id: string;
  label: string;
  /** null keeps the kit's own warm tokens exactly. */
  hue: number | null;
  chroma: number;
}

export const CANVASES: CanvasDef[] = [
  { id: "warm", label: "Warm", hue: null, chroma: 0 },
  { id: "paper", label: "Paper", hue: 0, chroma: 0 },
  { id: "cool", label: "Cool", hue: 250, chroma: 0.008 },
  { id: "slate", label: "Slate", hue: 255, chroma: 0.018 },
  { id: "cream", label: "Cream", hue: 85, chroma: 0.024 },
  { id: "sage", label: "Sage", hue: 145, chroma: 0.02 },
  { id: "lavender", label: "Lavender", hue: 300, chroma: 0.02 },
  { id: "clay", label: "Clay", hue: 45, chroma: 0.026 },
  { id: "rose", label: "Rose", hue: 10, chroma: 0.02 },
  { id: "navy", label: "Navy", hue: 260, chroma: 0.035 },
];

const ok = (l: number, c: number, h: number) => `oklch(${l} ${c.toFixed(4)} ${h})`;

function canvasVars(hue: number, chroma: number, mode: "light" | "dark") {
  const c = (k: number) => chroma * k;
  if (mode === "light")
    return {
      "--canvas": ok(0.985, c(0.8), hue),
      "--canvas-subtle": ok(0.967, c(1), hue),
      "--surface": ok(1, c(0.15), hue),
      "--surface-muted": ok(0.982, c(0.6), hue),
      "--surface-hover": ok(0.955, c(1), hue),
      "--line": ok(0.915, c(1), hue),
      "--line-strong": ok(0.865, c(1.1), hue),
      "--fg-body": ok(0.33, c(1.2), hue),
      "--fg-muted": ok(0.56, c(1.5), hue),
      "--fg-subtle": ok(0.72, c(1.2), hue),
    };
  return {
    "--canvas": ok(0.19, c(1), hue),
    "--canvas-subtle": ok(0.215, c(1), hue),
    "--surface": ok(0.228, c(1), hue),
    "--surface-muted": ok(0.248, c(1), hue),
    "--surface-hover": ok(0.268, c(1), hue),
    "--line": ok(0.298, c(1), hue),
    "--line-strong": ok(0.345, c(1), hue),
    "--fg-body": ok(0.86, c(0.5), hue),
    "--fg-muted": ok(0.66, c(0.9), hue),
    "--fg-subtle": ok(0.48, c(1), hue),
  };
}

/* ---------------- settings ---------------- */

export interface ThemeSettings {
  mode: "light" | "dark" | "system";
  /** Accent preset id, or "custom" to use accentHex. */
  accent: string;
  accentHex: string;
  /** Canvas preset id, or "custom" to use canvasHue/canvasChroma. */
  canvas: string;
  canvasHue: number;
  canvasChroma: number;
  fontBody: string;
  fontDisplay: string;
  fontMono: string;
  /** Multiplier for every corner radius. 0 = square, 1 = default, 2 = very round. */
  radius: number;
}

export const DEFAULT_THEME: ThemeSettings = {
  mode: "system",
  accent: "ink",
  accentHex: "#2563eb",
  canvas: "warm",
  canvasHue: 85,
  canvasChroma: 0.012,
  fontBody: "geist",
  fontDisplay: "instrument-serif",
  fontMono: "geist-mono",
  radius: 1,
};

/** Quick picks that set display + body + mono together. */
export const FONT_PAIRINGS: { id: string; label: string; display: string; body: string; mono: string }[] = [
  { id: "editorial", label: "Editorial", display: "instrument-serif", body: "geist", mono: "geist-mono" },
  { id: "classic", label: "Classic", display: "newsreader", body: "geist", mono: "geist-mono" },
  { id: "grotesk", label: "Grotesk", display: "space", body: "geist", mono: "geist-mono" },
  { id: "soft", label: "Soft", display: "fraunces", body: "dm-sans", mono: "dm-mono" },
  { id: "luxury", label: "Luxury", display: "cormorant", body: "manrope", mono: "ibm-plex" },
  { id: "magazine", label: "Magazine", display: "playfair", body: "work-sans", mono: "jetbrains" },
  { id: "startup", label: "Startup", display: "bricolage", body: "inter", mono: "jetbrains" },
  { id: "book", label: "Book", display: "eb-garamond", body: "spectral", mono: "source-code" },
  { id: "tech", label: "Tech", display: "sora", body: "figtree", mono: "fira-code" },
  { id: "brutal", label: "Brutal", display: "anton", body: "archivo", mono: "space-mono" },
  { id: "cyber", label: "Cyber", display: "orbitron", body: "oxanium", mono: "martian-mono" },
  { id: "friendly", label: "Friendly", display: "young-serif", body: "nunito", mono: "dm-mono" },
];

const RADII = { "--radius-sm": 0.25, "--radius-md": 0.375, "--radius-lg": 0.5, "--radius-xl": 0.75, "--radius-2xl": 1 };

const KEY = "kit-theme-settings";
const CSS_KEY = "kit-theme-css";
const FONTS_KEY = "kit-theme-fonts";

export function resolveMode(mode: ThemeSettings["mode"]): "light" | "dark" {
  if (mode !== "system") return mode;
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

const block = (selector: string, vars: Record<string, string>) =>
  `${selector} {\n${Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n")}\n}`;

/** The CSS this theme needs, for both modes. Paste it after tokens.css to reuse a theme. */
export function buildThemeCss(s: ThemeSettings) {
  const accent = s.accent === "custom" ? { hex: s.accentHex } : ACCENTS.find((a) => a.id === s.accent) ?? ACCENTS[0];
  const canvasDef = s.canvas === "custom" ? { hue: s.canvasHue, chroma: s.canvasChroma } : CANVASES.find((c) => c.id === s.canvas) ?? CANVASES[0];

  const shared: Record<string, string> = {
    "--font-body": fontStack(s.fontBody),
    "--font-display": fontStack(s.fontDisplay),
    "--font-code": fontStack(s.fontMono),
  };
  for (const [k, v] of Object.entries(RADII)) shared[k] = `${+(v * s.radius).toFixed(3)}rem`;

  const light = { ...shared, ...accentVars(accent.hex, "light"), ...(canvasDef.hue === null ? {} : canvasVars(canvasDef.hue, canvasDef.chroma, "light")) };
  const dark = { ...accentVars(accent.hex, "dark", "darkHex" in accent ? accent.darkHex : undefined), ...(canvasDef.hue === null ? {} : canvasVars(canvasDef.hue, canvasDef.chroma, "dark")) };

  // :root:root out-ranks the kit's own :root tokens regardless of stylesheet order.
  return `${block(":root:root", light)}\n\n${block(':root:root[data-theme="dark"]', dark)}\n`;
}

export function themeFontsUrl(s: ThemeSettings) {
  return googleFontsUrl([s.fontBody, s.fontDisplay, s.fontMono]);
}

export function applyTheme(s: ThemeSettings, root: HTMLElement = document.documentElement) {
  root.dataset.theme = resolveMode(s.mode);
  // Clear attributes from the older attribute-based themes.
  ["accent", "font", "radius", "canvas"].forEach((k) => delete root.dataset[k]);
  let style = document.getElementById("kit-theme") as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement("style");
    style.id = "kit-theme";
    document.head.appendChild(style);
  }
  const css = buildThemeCss(s);
  style.textContent = css;
  [s.fontBody, s.fontDisplay, s.fontMono].forEach(loadFont);
  try {
    localStorage.setItem(CSS_KEY, css);
    localStorage.setItem(FONTS_KEY, themeFontsUrl(s) ?? "");
  } catch {
    /* storage blocked */
  }
}

export function loadTheme(): ThemeSettings {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      // v1 stored `font` / `radius` as preset names
      if (typeof saved.radius === "string") saved.radius = { sharp: 0.3, default: 1, round: 1.8 }[saved.radius as string] ?? 1;
      if (typeof saved.font === "string") {
        const p = FONT_PAIRINGS.find((f) => f.id === saved.font);
        if (p) Object.assign(saved, { fontDisplay: p.display, fontBody: p.body, fontMono: p.mono });
        delete saved.font;
      }
      return { ...DEFAULT_THEME, ...saved };
    }
  } catch {
    /* storage blocked or bad JSON */
  }
  return DEFAULT_THEME;
}

export function saveTheme(s: ThemeSettings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage blocked */
  }
}

/** Inline in <head> to restore the saved theme before first paint. */
export const THEME_BOOT_SCRIPT = `try{var d=document,r=d.documentElement,s=JSON.parse(localStorage.getItem("${KEY}")||"{}"),m=s.mode||"system";r.dataset.theme=m==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):m;var c=localStorage.getItem("${CSS_KEY}");if(c){var t=d.createElement("style");t.id="kit-theme";t.textContent=c;d.head.appendChild(t)}var f=localStorage.getItem("${FONTS_KEY}");if(f){var l=d.createElement("link");l.rel="stylesheet";l.href=f;d.head.appendChild(l)}}catch(e){}`;

/** Theme settings as React state: applied and saved on every change. */
export function useThemeSettings() {
  const [settings, setSettings] = React.useState<ThemeSettings>(loadTheme);

  React.useEffect(() => {
    applyTheme(settings);
    saveTheme(settings);
    if (settings.mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme(settings);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [settings]);

  const update = React.useCallback(<K extends keyof ThemeSettings>(key: K, value: ThemeSettings[K]) => {
    setSettings((s) => ({ ...s, [key]: value }));
  }, []);
  const patch = React.useCallback((p: Partial<ThemeSettings>) => setSettings((s) => ({ ...s, ...p })), []);

  return { settings, update, patch, reset: () => setSettings(DEFAULT_THEME) };
}
