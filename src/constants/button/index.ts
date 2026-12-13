import type { ComponentDoc } from "@/types/docs"

export const BUTTON_DOC: ComponentDoc = {
  slug: "button",
  name: "Button",
  description: "Triggers an action. Sharp, compact, and it presses in when clicked.",
  registry: "button",
  files: ["button/(index)/index.tsx"],
  demos: [
    { name: "button-variants", title: "Variants" },
    { name: "button-sizes", title: "Sizes and icons" },
    { name: "button-states", title: "States and links" },
  ],
  guidelines: [
    "Use one primary (inverted) button per view. Everything else is secondary, outline or ghost.",
    "Buttons scale to 0.97 when pressed and icon buttons to 0.94. The press lands in 100ms and releases in 150ms. Keep this feedback: it is part of the brand.",
    "Use `asChild` to render a link that looks like a button.",
  ],
  props: [
    {
      prop: "variant",
      values: "primary · secondary · outline · ghost · destructive · link",
      default: "primary",
    },
    { prop: "size", values: "sm · md · lg · icon · icon-sm", default: "md" },
    { prop: "asChild", values: "boolean", default: "false" },
  ],
}
