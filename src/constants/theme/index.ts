import type { Theme, ThemeId } from "@/types/theme"

export const THEMES: Theme[] = [
  { id: "zinc", name: "Default", value: "#18181b" },
  { id: "olive", name: "Olive Dark", value: "#1D1D16" },
  { id: "black", name: "Black", value: "#000000" },
  { id: "warm", name: "Warm Dark", value: "#131010" },
  { id: "white", name: "White", value: "#FFFFFF", light: true },
]

/** The docs site shows Black unless the visitor picked another background on the Colors page. */
export const DEFAULT_THEME: ThemeId = "black"

export const THEME_STORAGE_KEY = "sp-theme"
