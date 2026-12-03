/*
 * Font registry. Fonts marked `bundled` ship with the kit (fontsource); the rest load
 * from Google Fonts on demand with loadFont(), so unused fonts cost nothing.
 */

export type FontCategory = "sans" | "serif" | "display" | "mono" | "script" | "pixel";

export interface FontDef {
  id: string;
  family: string;
  category: FontCategory;
  /** Google Fonts css2 family spec (without "family="). */
  google?: string;
  /** Already included through @fontsource imports in tokens/themes CSS. */
  bundled?: boolean;
  /** Name the CSS uses when it differs from `family` (fontsource variable fonts). */
  cssFamily?: string;
}

const g = (spec: string) => spec;

export const FONTS: FontDef[] = [
  // ---- Sans: UI and body ----
  { id: "geist", family: "Geist", cssFamily: "Geist Variable", category: "sans", bundled: true, google: g("Geist:wght@300;400;500;600;700;800") },
  { id: "inter", family: "Inter", category: "sans", google: g("Inter:wght@300;400;500;600;700;800") },
  { id: "jakarta", family: "Plus Jakarta Sans", category: "sans", google: g("Plus+Jakarta+Sans:wght@300;400;500;600;700;800") },
  { id: "dm-sans", family: "DM Sans", cssFamily: "DM Sans Variable", category: "sans", bundled: true, google: g("DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700") },
  { id: "manrope", family: "Manrope", category: "sans", google: g("Manrope:wght@400;500;600;700;800") },
  { id: "outfit", family: "Outfit", category: "sans", google: g("Outfit:wght@300;400;500;600;700;800") },
  { id: "urbanist", family: "Urbanist", category: "sans", google: g("Urbanist:ital,wght@0,400;0,500;0,600;0,700;0,800") },
  { id: "poppins", family: "Poppins", category: "sans", google: g("Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800") },
  { id: "montserrat", family: "Montserrat", category: "sans", google: g("Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900") },
  { id: "instrument-sans", family: "Instrument Sans", category: "sans", google: g("Instrument+Sans:ital,wght@0,400;0,600;0,700;1,400") },
  { id: "albert-sans", family: "Albert Sans", category: "sans", google: g("Albert+Sans:ital,wght@0,400;0,600;0,700;1,400") },
  { id: "work-sans", family: "Work Sans", category: "sans", google: g("Work+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400") },
  { id: "nunito", family: "Nunito", category: "sans", google: g("Nunito:ital,wght@0,400;0,600;0,700;0,800;1,400") },
  { id: "lexend", family: "Lexend", category: "sans", google: g("Lexend:wght@400;500;600;700") },
  { id: "quicksand", family: "Quicksand", category: "sans", google: g("Quicksand:wght@400;500;600;700") },
  { id: "figtree", family: "Figtree", category: "sans", google: g("Figtree:ital,wght@0,400;0,500;0,600;0,700;1,400") },
  { id: "onest", family: "Onest", category: "sans", google: g("Onest:wght@400;500;600;700") },
  { id: "schibsted", family: "Schibsted Grotesk", category: "sans", google: g("Schibsted+Grotesk:ital,wght@0,400;0,500;0,600;0,700;1,400") },
  { id: "archivo", family: "Archivo", category: "sans", google: g("Archivo:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400") },
  { id: "red-hat", family: "Red Hat Display", category: "sans", google: g("Red+Hat+Display:ital,wght@0,400;0,500;0,600;0,700;1,400") },

  // ---- Display grotesques and techno ----
  { id: "space", family: "Space Grotesk", cssFamily: "Space Grotesk Variable", category: "display", bundled: true, google: g("Space+Grotesk:wght@400;500;600;700") },
  { id: "syne", family: "Syne", category: "display", google: g("Syne:wght@500;600;700;800") },
  { id: "bricolage", family: "Bricolage Grotesque", category: "display", google: g("Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800") },
  { id: "sora", family: "Sora", category: "display", google: g("Sora:wght@400;500;600;700;800") },
  { id: "epilogue", family: "Epilogue", category: "display", google: g("Epilogue:ital,wght@0,400;0,600;0,700;0,800") },
  { id: "familjen", family: "Familjen Grotesk", category: "display", google: g("Familjen+Grotesk:ital,wght@0,400;0,500;0,600;0,700;1,400") },
  { id: "unbounded", family: "Unbounded", category: "display", google: g("Unbounded:wght@400;600;700;800") },
  { id: "oxanium", family: "Oxanium", category: "display", google: g("Oxanium:wght@500;600;700;800") },
  { id: "orbitron", family: "Orbitron", category: "display", google: g("Orbitron:wght@500;600;700;800;900") },
  { id: "audiowide", family: "Audiowide", category: "display", google: g("Audiowide") },
  { id: "righteous", family: "Righteous", category: "display", google: g("Righteous") },
  { id: "chakra-petch", family: "Chakra Petch", category: "display", google: g("Chakra+Petch:ital,wght@0,400;0,600;0,700;1,400") },
  { id: "bebas-neue", family: "Bebas Neue", category: "display", google: g("Bebas+Neue") },
  { id: "anton", family: "Anton", category: "display", google: g("Anton") },
  { id: "oswald", family: "Oswald", category: "display", google: g("Oswald:wght@400;600;700") },
  { id: "bungee", family: "Bungee", category: "display", google: g("Bungee") },
  { id: "russo-one", family: "Russo One", category: "display", google: g("Russo+One") },
  { id: "comfortaa", family: "Comfortaa", category: "display", google: g("Comfortaa:wght@400;600;700") },
  { id: "teko", family: "Teko", category: "display", google: g("Teko:wght@400;600;700") },

  // ---- Serif: editorial and book ----
  { id: "instrument-serif", family: "Instrument Serif", category: "serif", bundled: true, google: g("Instrument+Serif:ital@0;1") },
  { id: "newsreader", family: "Newsreader", cssFamily: "Newsreader Variable", category: "serif", bundled: true, google: g("Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400") },
  { id: "fraunces", family: "Fraunces", cssFamily: "Fraunces Variable", category: "serif", bundled: true, google: g("Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,500") },
  { id: "playfair", family: "Playfair Display", category: "serif", google: g("Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;0,900;1,500") },
  { id: "cormorant", family: "Cormorant Garamond", category: "serif", google: g("Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500") },
  { id: "eb-garamond", family: "EB Garamond", category: "serif", google: g("EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400") },
  { id: "lora", family: "Lora", category: "serif", google: g("Lora:ital,wght@0,400;0,500;0,600;0,700;1,400") },
  { id: "spectral", family: "Spectral", category: "serif", google: g("Spectral:ital,wght@0,400;0,500;0,600;0,700;1,400") },
  { id: "libre-baskerville", family: "Libre Baskerville", category: "serif", google: g("Libre+Baskerville:ital,wght@0,400;0,700;1,400") },
  { id: "crimson-pro", family: "Crimson Pro", category: "serif", google: g("Crimson+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400") },
  { id: "bodoni", family: "Bodoni Moda", category: "serif", google: g("Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,700;1,6..96,500") },
  { id: "dm-serif", family: "DM Serif Display", category: "serif", google: g("DM+Serif+Display:ital@0;1") },
  { id: "besley", family: "Besley", category: "serif", google: g("Besley:ital,wght@0,500;0,700;1,500") },
  { id: "young-serif", family: "Young Serif", category: "serif", google: g("Young+Serif") },
  { id: "gloock", family: "Gloock", category: "serif", google: g("Gloock") },
  { id: "cinzel", family: "Cinzel", category: "serif", google: g("Cinzel:wght@500;600;700;800;900") },
  { id: "cinzel-decorative", family: "Cinzel Decorative", category: "serif", google: g("Cinzel+Decorative:wght@700;900") },
  { id: "abril-fatface", family: "Abril Fatface", category: "serif", google: g("Abril+Fatface") },

  // ---- Mono ----
  { id: "geist-mono", family: "Geist Mono", cssFamily: "Geist Mono Variable", category: "mono", bundled: true, google: g("Geist+Mono:wght@400;500;600;700") },
  { id: "jetbrains", family: "JetBrains Mono", category: "mono", google: g("JetBrains+Mono:wght@400;500;600;700") },
  { id: "fira-code", family: "Fira Code", category: "mono", google: g("Fira+Code:wght@400;500;600;700") },
  { id: "ibm-plex", family: "IBM Plex Mono", category: "mono", google: g("IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400") },
  { id: "space-mono", family: "Space Mono", category: "mono", google: g("Space+Mono:ital,wght@0,400;0,700;1,400") },
  { id: "dm-mono", family: "DM Mono", category: "mono", google: g("DM+Mono:ital,wght@0,400;0,500;1,400") },
  { id: "inconsolata", family: "Inconsolata", category: "mono", google: g("Inconsolata:wght@400;600;700") },
  { id: "source-code", family: "Source Code Pro", category: "mono", google: g("Source+Code+Pro:ital,wght@0,400;0,600;0,700;1,400") },
  { id: "martian-mono", family: "Martian Mono", category: "mono", google: g("Martian+Mono:wght@400;500;600") },
  { id: "major-mono", family: "Major Mono Display", category: "mono", google: g("Major+Mono+Display") },

  // ---- Script ----
  { id: "caveat", family: "Caveat", category: "script", google: g("Caveat:wght@400;600;700") },
  { id: "dancing-script", family: "Dancing Script", category: "script", google: g("Dancing+Script:wght@400;600;700") },
  { id: "pacifico", family: "Pacifico", category: "script", google: g("Pacifico") },
  { id: "great-vibes", family: "Great Vibes", category: "script", google: g("Great+Vibes") },
  { id: "kalam", family: "Kalam", category: "script", google: g("Kalam:wght@400;700") },

  // ---- Pixel and glitch ----
  { id: "press-start", family: "Press Start 2P", category: "pixel", google: g("Press+Start+2P") },
  { id: "silkscreen", family: "Silkscreen", category: "pixel", google: g("Silkscreen:wght@400;700") },
  { id: "vt323", family: "VT323", category: "pixel", google: g("VT323") },
  { id: "rubik-glitch", family: "Rubik Glitch", category: "pixel", google: g("Rubik+Glitch") },
];

export const FONT_CATEGORIES: { id: FontCategory; label: string }[] = [
  { id: "sans", label: "Sans" },
  { id: "serif", label: "Serif" },
  { id: "display", label: "Display" },
  { id: "mono", label: "Mono" },
  { id: "script", label: "Script" },
  { id: "pixel", label: "Pixel" },
];

const fallbacks: Record<FontCategory, string> = {
  sans: '"Helvetica Neue", ui-sans-serif, system-ui, sans-serif',
  display: '"Helvetica Neue", ui-sans-serif, system-ui, sans-serif',
  serif: "Georgia, ui-serif, serif",
  mono: "ui-monospace, SFMono-Regular, Menlo, monospace",
  script: "cursive",
  pixel: "ui-monospace, monospace",
};

export const getFont = (id: string) => FONTS.find((f) => f.id === id) ?? FONTS[0];

/** CSS font-family value for a font id, with a sensible fallback stack. */
export function fontStack(id: string) {
  const f = getFont(id);
  const names = f.cssFamily ? `"${f.cssFamily}", "${f.family}"` : `"${f.family}"`;
  return `${names}, ${fallbacks[f.category]}`;
}

/** Google Fonts stylesheet URL for a set of fonts (bundled ones are skipped). */
export function googleFontsUrl(ids: string[]) {
  const specs = [...new Set(ids)].map(getFont).filter((f) => !f.bundled && f.google).map((f) => `family=${f.google}`);
  return specs.length ? `https://fonts.googleapis.com/css2?${specs.join("&")}&display=swap` : null;
}

const loaded = new Set<string>();

/** Adds the Google Fonts stylesheet for a font once. Resolves when the stylesheet has loaded. */
export function loadFont(id: string): Promise<void> {
  const f = getFont(id);
  if (f.bundled || !f.google || loaded.has(f.id) || typeof document === "undefined") return Promise.resolve();
  loaded.add(f.id);
  return new Promise((resolve) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = googleFontsUrl([f.id])!;
    link.dataset.kitFont = f.id;
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.appendChild(link);
  });
}
