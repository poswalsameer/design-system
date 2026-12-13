import type { ComponentDoc } from "@/types/docs"

export const COLLAPSIBLE_DOC: ComponentDoc = {
  slug: "collapsible",
  name: "Collapsible",
  description: "Shows and hides one section of content, with the system's open and close motion.",
  registry: "collapsible",
  files: ["collapsible/(index)/index.tsx"],
  demos: [
    { name: "collapsible-show-more", title: "Show more" },
    { name: "collapsible-settings", title: "Settings section" },
  ],
  guidelines: [
    "Use it for one section that can be hidden: a long paragraph, advanced settings, a file's source. Code block's `collapsible` option is built on it.",
    "Opens over 240ms with ease-in-out (it grows on screen) and closes over 180ms with ease-out (exits are faster). Under reduced motion it snaps open with a fade.",
    'Closed content stays in the page but hidden, so it\'s skipped by the keyboard and still readable by search engines and "Copy as .md".',
    "`CollapsibleTrigger` is unstyled. Give it a visible label; wide triggers darken on press (`active:bg-surface`) instead of scaling. Use `CollapsibleChevron` for the standard rotating arrow.",
    "Don't hide what people need first. For a group where only one section is open at a time, use an accordion instead.",
  ],
  props: [
    { prop: "defaultOpen", values: "boolean", default: "false" },
    { prop: "open / onOpenChange", values: "controlled state" },
    { prop: "disabled", values: "boolean", default: "false" },
    { prop: "CollapsibleTrigger asChild", values: "boolean", default: "false" },
  ],
}
