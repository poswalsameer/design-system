import type { ComponentDoc } from "@/types/docs"

export const ALERT_DOC: ComponentDoc = {
  slug: "alert",
  name: "Alert",
  description: "An inline, persistent message about the state of a page or form.",
  registry: "alert",
  files: ["alert/(index)/index.tsx"],
  demos: [{ name: "alert-variants", title: "Variants" }],
  guidelines: [
    "Use for messages that should stay on screen. For transient feedback use a Toast.",
    "Status color goes on the border, tint and title. The description stays neutral so it reads easily.",
    "Lead with an icon and keep titles under one line.",
  ],
  props: [
    { prop: "variant", values: "default · info · success · warning · danger", default: "default" },
  ],
}
