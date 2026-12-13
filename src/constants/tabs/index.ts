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
    "Content switches instantly, with no animation. Arrow keys change tabs, and keyboard actions should never animate. Tabs are also switched dozens of times a session.",
  ],
  props: [{ prop: "TabsList variant", values: "underline · segmented", default: "underline" }],
}
