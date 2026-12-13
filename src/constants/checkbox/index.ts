import type { ComponentDoc } from "@/types/docs"

export const CHECKBOX_DOC: ComponentDoc = {
  slug: "checkbox",
  name: "Checkbox",
  description: "Selects one or more options, or toggles an on/off value in a form.",
  registry: "checkbox",
  files: ["checkbox/(index)/index.tsx"],
  demos: [{ name: "checkbox-default", title: "Default" }],
  guidelines: [
    "Always pair it with a Label. Clicking the label toggles the box.",
    "Use `checked=\"indeterminate\"` for a parent of partially selected children.",
    "For settings that apply instantly, use a Switch instead.",
  ],
}
