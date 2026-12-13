import type { ComponentDoc } from "@/types/docs"

export const INPUT_DOC: ComponentDoc = {
  slug: "input",
  name: "Input",
  description: "A single-line text field.",
  registry: "input",
  files: ["input/(index)/index.tsx"],
  demos: [
    { name: "input-default", title: "With label and hint" },
    { name: "input-states", title: "States" },
  ],
  guidelines: [
    "Inputs are transparent with a 1px border, so they sit on any background theme.",
    "Mark errors with `aria-invalid`. The border turns red. Put the message below the field in danger text.",
    "Placeholders are examples, not labels.",
  ],
}
