import type { ComponentDoc } from "@/types/docs"

export const DIALOG_DOC: ComponentDoc = {
  slug: "dialog",
  name: "Dialog",
  description: "A modal window that interrupts the flow for a focused task or decision.",
  registry: "dialog",
  files: ["dialog/(index)/index.tsx"],
  demos: [
    { name: "dialog-default", title: "Form" },
    { name: "dialog-destructive", title: "Destructive confirmation" },
  ],
  guidelines: [
    "Keep it to a single task. Title it with a verb (\"Edit profile\", \"Delete project?\").",
    "Put the primary action last in the footer. On mobile it stacks on top.",
    "Opens over 240ms (0.97 to 1 scale, an 8px rise, the brand ease-out) and closes faster, in 150ms. It scales from the center because it isn't anchored to a trigger.",
  ],
}
