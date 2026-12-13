import type { ComponentDoc } from "@/types/docs"

export const SELECT_DOC: ComponentDoc = {
  slug: "select",
  name: "Select",
  description: "Picks one value from a list, in a popover menu.",
  registry: "select",
  files: ["select/(index)/index.tsx"],
  demos: [{ name: "select-default", title: "Default" }],
  guidelines: [
    "Use it for 5–15 options. For fewer, use segmented Tabs or radio buttons.",
    "The trigger matches Input exactly, so forms line up.",
  ],
  props: [{ prop: "SelectTrigger size", values: "sm · md", default: "md" }],
}
