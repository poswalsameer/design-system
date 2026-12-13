import type { ComponentDoc } from "@/types/docs"

export const TOOLTIP_DOC: ComponentDoc = {
  slug: "tooltip",
  name: "Tooltip",
  description: "A short label shown on hover or focus.",
  registry: "tooltip",
  files: ["tooltip/(index)/index.tsx"],
  demos: [{ name: "tooltip-default", title: "Icon buttons" }],
  guidelines: [
    "Mount one `<TooltipProvider>` at your app root. Once a tooltip is open, its neighbours appear instantly with no delay or animation.",
    "Opens in 125ms from its trigger and closes with an 80ms fade (no scale), so moving between tooltips never shows two at once.",
    "Every icon-only button needs one. Also set `aria-label` on the button.",
    "Keep it to a few words. Never put interactive content in a tooltip.",
  ],
}
