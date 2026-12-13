import type { ThemeId } from "@/types/theme"
import { THEMES, THEME_STORAGE_KEY } from "@/constants/theme"

const THEME_IDS = THEMES.map((theme) => theme.id)

/** Inline <head> script: applies a saved theme before the first paint. */
export const themeScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(${JSON.stringify(THEME_IDS)}.indexOf(t)>-1)document.documentElement.dataset.theme=t}catch(e){}`

export function getTheme(): ThemeId | undefined {
  const current = document.documentElement.dataset.theme as ThemeId | undefined
  return current && THEME_IDS.includes(current) ? current : undefined
}

/** Marks the matching [data-theme-option] button as pressed and the rest as not. */
export function syncThemeOptions(scope: ParentNode = document) {
  const current = getTheme()
  scope.querySelectorAll<HTMLElement>("[data-theme-option]").forEach((option) => {
    option.setAttribute("aria-pressed", String(option.dataset.themeOption === current))
  })
}

/** Switches the background, remembers it, and cross-fades when the browser supports view transitions. */
export function setTheme(id: ThemeId) {
  const apply = () => {
    // "zinc" has no rule of its own, so it falls back to the :root defaults.
    document.documentElement.dataset.theme = id
    syncThemeOptions()
    try {
      localStorage.setItem(THEME_STORAGE_KEY, id)
    } catch {
      // Storage can be unavailable (private mode, blocked site data).
    }
  }

  if (document.startViewTransition) document.startViewTransition(apply)
  else apply()
}
