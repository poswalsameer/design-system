import type { ComponentDoc } from "@/types/docs"

export const SWITCH_DOC: ComponentDoc = {
  slug: "switch",
  name: "Switch",
  description: "Toggles a setting that takes effect immediately.",
  registry: "switch",
  files: ["switch/(index)/index.tsx"],
  demos: [{ name: "switch-default", title: "Settings list" }],
  guidelines: [
    "Use a switch only when the change applies instantly. Inside a form that is submitted, use a Checkbox.",
    "Square track, square thumb. The thumb squeezes slightly while pressed.",
  ],
}
