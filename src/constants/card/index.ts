import type { ComponentDoc } from "@/types/docs"

export const CARD_DOC: ComponentDoc = {
  slug: "card",
  name: "Card",
  description: "Groups related content inside a 1px ruled frame.",
  registry: "card",
  files: ["card/(index)/index.tsx"],
  demos: [
    { name: "card-default", title: "Default" },
    { name: "card-interactive", title: "Interactive list" },
  ],
  guidelines: [
    "Cards are bordered, not shadowed. Depth comes from the rule, not elevation.",
    "Use `interactive` when the whole card is a link. It fills with the subtle surface tint on hover and darkens on press. Wide surfaces darken instead of scaling, since scaling them looks wobbly.",
    "Use `filled` for nested cards or callouts on a busy background.",
  ],
  props: [{ prop: "variant", values: "default · interactive · filled", default: "default" }],
}
