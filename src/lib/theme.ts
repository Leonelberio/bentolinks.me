export const THEME_OPTIONS = [
  { id: "default", label: "Default", description: "Clean and neutral" },
  { id: "ocean", label: "Ocean", description: "Blue and teal" },
  { id: "forest", label: "Forest", description: "Green and natural" },
  { id: "warm", label: "Warm", description: "Amber and cozy" },
  { id: "soft", label: "Soft", description: "Extra rounded" },
  { id: "sharp", label: "Sharp", description: "Minimal corners" },
] as const;

export type ThemeId = (typeof THEME_OPTIONS)[number]["id"];

export const DEFAULT_THEME: ThemeId = "default";

export function isValidTheme(value: string | null | undefined): value is ThemeId {
  return THEME_OPTIONS.some((t) => t.id === value);
}

export function normalizeTheme(value: string | null | undefined): ThemeId {
  return isValidTheme(value) ? value : DEFAULT_THEME;
}
