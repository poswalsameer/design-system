export type ThemeId = "zinc" | "olive" | "black" | "warm" | "white"

export type Theme = {
  id: ThemeId
  name: string
  /** Background color, shown as the swatch */
  value: string
  light?: boolean
}
