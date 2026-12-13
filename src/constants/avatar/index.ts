import type { ComponentDoc } from "@/types/docs"

export const AVATAR_DOC: ComponentDoc = {
  slug: "avatar",
  name: "Avatar",
  description: "A person or entity, as an image with an initials fallback.",
  registry: "avatar",
  files: ["avatar/(index)/index.tsx"],
  demos: [{ name: "avatar-default", title: "Sizes and groups" }],
  guidelines: [
    "Avatars are square, like everything else in the system. There is no circle option.",
    "Always pass a fallback of 1–2 initials.",
  ],
  props: [
    { prop: "size", values: "sm · md · lg", default: "md" },
  ],
}
