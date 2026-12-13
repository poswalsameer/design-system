import type { ComponentDoc } from "@/types/docs"

export const SCROLL_AREA_DOC: ComponentDoc = {
  slug: "scroll-area",
  name: "Scroll area",
  description:
    "A scroll container with a thin, square scrollbar that appears only when you need it.",
  registry: "scroll-area",
  files: ["scroll-area/(index)/index.tsx"],
  demos: [
    { name: "scroll-area-vertical", title: "Vertical" },
    { name: "scroll-area-horizontal", title: "Horizontal" },
  ],
  guidelines: [
    "Native scrollbars are already styled thin by `sp-theme.css`. Use ScrollArea for fixed-height panels (sidebars, menus, lists), where you want the scrollbar to fade in and look the same in every browser.",
    "The thumb fades in on hover or scroll (150ms), then hides 600ms after you stop. It widens from 4px to 6px under the pointer, so it's easy to grab. The growth uses `scale`, not width, so it never triggers layout.",
    "Scrolling stays native: wheel, touch, keyboard and momentum all work as usual. Give the root a fixed height (or `h-full` inside a sized parent).",
  ],
  props: [
    { prop: "orientation", values: "vertical · horizontal · both", default: "vertical" },
    { prop: "type", values: "hover · scroll · auto · always", default: "hover" },
    { prop: "scrollHideDelay", values: "number (ms)", default: "600" },
  ],
}
