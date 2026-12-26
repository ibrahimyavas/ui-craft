import * as React from "react";
import { resolveMode, useThemeSettings } from "@/lib/theme";

type Ctx = ReturnType<typeof useThemeSettings>;
const ThemeContext = React.createContext<Ctx | null>(null);

/** One theme state for the whole playground: the navbar toggle and the studio edit the same settings. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const value = useThemeSettings();
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useKitTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) throw new Error("useKitTheme must be used inside <ThemeProvider>");
  const resolved = resolveMode(ctx.settings.mode);
  const toggleMode = () => ctx.update("mode", resolved === "dark" ? "light" : "dark");
  return { ...ctx, resolved, toggleMode };
}
