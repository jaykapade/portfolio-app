/**
 * Colour themes — the single source of truth. Each one only sets the brand hue (--h) and
 * chroma scale (--c) on <html>; every token in app/globals.css is derived from those,
 * in light and dark mode. Add or retune a theme here and nothing else needs to change.
 */
// The first entry is the default (server-rendered on <html> in app/layout.tsx).
export const colorThemes = [
  // Indigo nudged toward blue (original brand hue was 272, which read too purple).
  { id: "indigo", label: "Indigo", hue: 262, chroma: 0.9 },
  { id: "blue", label: "Blue", hue: 250, chroma: 1 },
  { id: "violet", label: "Violet", hue: 300, chroma: 1 },
  { id: "teal", label: "Teal", hue: 195, chroma: 0.8 },
  { id: "emerald", label: "Emerald", hue: 158, chroma: 0.8 },
  { id: "rose", label: "Rose", hue: 12, chroma: 0.95 },
  { id: "slate", label: "Slate", hue: 255, chroma: 0.25 },
] as const;

export type ColorThemeId = (typeof colorThemes)[number]["id"];

export const DEFAULT_COLOR_THEME: ColorThemeId = colorThemes[0].id;
export const COLOR_THEME_STORAGE_KEY = "color-theme";

export function isColorThemeId(value: unknown): value is ColorThemeId {
  return colorThemes.some((t) => t.id === value);
}

/** CSS variables for a theme, e.g. for the server-rendered style on <html>. */
export function colorThemeVars(id: ColorThemeId) {
  const t = colorThemes.find((theme) => theme.id === id) ?? colorThemes[0];
  return { "--h": String(t.hue), "--c": String(t.chroma) };
}

/** Sets the theme's variables (and data-color, used to restore React state) on <html>. */
export function applyColorTheme(id: ColorThemeId) {
  const root = document.documentElement;
  for (const [name, value] of Object.entries(colorThemeVars(id))) root.style.setProperty(name, value);
  root.setAttribute("data-color", id);
}

/**
 * Inline <head> script: applies the saved colour theme before first paint (no flash).
 * Same effect as applyColorTheme, inlined because it runs before any bundle loads.
 */
const themeMap = Object.fromEntries(colorThemes.map((t) => [t.id, [t.hue, t.chroma]]));
export const colorThemeScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  COLOR_THEME_STORAGE_KEY,
)}),M=${JSON.stringify(themeMap)},m=M.hasOwnProperty(t)&&M[t];if(m){var r=document.documentElement;r.style.setProperty("--h",m[0]);r.style.setProperty("--c",m[1]);r.setAttribute("data-color",t)}}catch(e){}})()`;
