import * as React from "react";

/*
 * Style roles for components ported from the old library.
 * The old components asked a context for radius/contrast/hover classes; here those
 * resolve to kit token classes, so the theme (radius, colors) still controls them.
 */

export type RadiusRole = "card" | "button" | "badge" | "input";
export type ContrastMode = "normal" | "high" | "low";

const radius: Record<RadiusRole, string> = {
  card: "rounded-xl",
  button: "rounded-md",
  badge: "rounded-full",
  input: "rounded-md",
};

export function useKitConfig() {
  return {
    getBorderRadiusClass: (role: RadiusRole = "card") => radius[role],
    contrastMode: "normal" as ContrastMode,
    getContrastClass: () => "",
    getHoverClass: () => "transition-[box-shadow,border-color] duration-200 hover:border-line-strong hover:shadow-soft",
    getAnimationClass: (_staggerIndex = 0) => "animate-fade-in",
  };
}

/** Accent classes that follow the theme's primary color. */
export const accentClasses = {
  bg: "bg-primary",
  text: "text-primary",
  ring: "ring-ring",
  gradient: "from-primary to-primary-hover",
} as const;

/** Current light/dark mode, kept in sync with <html data-theme>. */
export function useColorMode(): "light" | "dark" {
  const get = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  const [mode, setMode] = React.useState<"light" | "dark">(get);
  React.useEffect(() => {
    const mo = new MutationObserver(() => setMode(get()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return mode;
}

/*
 * Compatibility for components ported from the old library, which read accent and
 * mode from a ThemeContext. Accent now always means the theme's primary color.
 */
export const ACCENT_COLORS: Record<string, typeof accentClasses & { label: string }> = new Proxy(
  {},
  { get: () => ({ ...accentClasses, label: "Accent" }) },
);

export function useTheme() {
  const theme = useColorMode();
  const setTheme = (t: "light" | "dark") => {
    document.documentElement.dataset.theme = t;
  };
  return { theme, setTheme, toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"), accent: "accent" };
}
