export type ColorToken = {
  /** CSS variable, e.g. --foreground */
  name: string
  /** Tailwind utility, e.g. text-foreground */
  tw: string
  dark: string
  light: string
  use: string
  /** How the swatch previews it. Fills by default. */
  kind?: "text" | "border"
}

export type ColorTokenGroup = {
  id: string
  title: string
  description: string
  tokens: ColorToken[]
}

export type BackgroundThemeRow = {
  name: string
  /** Value of <html data-theme> */
  attribute: string
  background: string
  mode: "Dark" | "Light"
}
