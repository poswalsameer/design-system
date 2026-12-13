import type { ComponentDoc } from "@/types/docs"

export const TABS_DOC: ComponentDoc = {
  slug: "tabs",
  name: "Tabs",
  description: "Switches between related views in the same space.",
  registry: "tabs",
  files: ["tabs/(index)/index.tsx"],
  demos: [
    { name: "tabs-underline", title: "Underline" },
    { name: "tabs-segmented", title: "Segmented" },
  ],
  guidelines: [
    "`underline` is the signature tab style: muted text, the active tab is underlined. Use it for page-level sections.",
    "`segmented` is for compact toggles inside cards and toolbars.",
    "Content blurs in when it changes: a 2px blur and a 4px rise over 240ms. It's lighter than the page entrance because tabs are switched often.",
  ],
  props: [{ prop: "TabsList variant", values: "underline · segmented", default: "underline" }],
}
