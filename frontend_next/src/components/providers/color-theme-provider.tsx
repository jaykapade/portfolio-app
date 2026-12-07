"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  applyColorTheme,
  COLOR_THEME_STORAGE_KEY,
  DEFAULT_COLOR_THEME,
  isColorThemeId,
  type ColorThemeId,
} from "@/config/themes";

type ColorThemeContextValue = {
  colorTheme: ColorThemeId;
  setColorTheme: (id: ColorThemeId) => void;
};

const ColorThemeContext = createContext<ColorThemeContextValue | null>(null);

export function ColorThemeProvider({ children }: { children: React.ReactNode }) {
  // The inline script in layout.tsx already applied the saved theme before paint;
  // here we only sync React state with it after mount.
  const [colorTheme, setState] = useState<ColorThemeId>(DEFAULT_COLOR_THEME);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-color");
    if (isColorThemeId(current)) setState(current);
  }, []);

  const setColorTheme = useCallback((id: ColorThemeId) => {
    applyColorTheme(id);
    setState(id);
    try {
      localStorage.setItem(COLOR_THEME_STORAGE_KEY, id);
    } catch {
      // Storage unavailable (private mode): the choice just won't persist.
    }
  }, []);

  const value = useMemo(() => ({ colorTheme, setColorTheme }), [colorTheme, setColorTheme]);

  return <ColorThemeContext.Provider value={value}>{children}</ColorThemeContext.Provider>;
}

export function useColorTheme() {
  const ctx = useContext(ColorThemeContext);
  if (!ctx) throw new Error("useColorTheme must be used inside <ColorThemeProvider>");
  return ctx;
}
