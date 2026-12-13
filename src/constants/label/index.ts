import type { ComponentDoc } from "@/types/docs"

export const LABEL_DOC: ComponentDoc = {
  slug: "label",
  name: "Label",
  description: "An accessible caption for a form control.",
  registry: "label",
  files: ["label/(index)/index.tsx"],
  demos: [{ name: "label-default", title: "Default" }],
  guidelines: [
    "Link it to its control with `htmlFor`. A disabled peer dims the label automatically.",
    "Keep labels short and in sentence case.",
  ],
}
