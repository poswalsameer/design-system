import type { BorderStrength, RadiusRow } from "@/types/foundations/borders"

export const BORDER_STRENGTHS: BorderStrength[] = [
  { name: "Default", className: "border-border", use: "Section rules, cards, popovers" },
  { name: "Subtle", className: "border-border-subtle", use: "Image frames, table rows" },
  { name: "Strong", className: "border-border-strong", use: "Hover on controls" },
]

export const RADIUS_SAMPLES = ["Button", "Input", "Card", "Avatar"]

export const RADIUS_ROWS: RadiusRow[] = [
  { token: "--radius", value: "0px", appliesTo: "Everything" },
  {
    token: "rounded-xs … rounded-4xl",
    value: "0px",
    appliesTo: "All mapped to 0, so stock shadcn components stay square too",
  },
]
