import type { ComponentDoc } from "@/types/docs"

export const BADGE_DOC: ComponentDoc = {
  slug: "badge",
  name: "Badge",
  description: "A compact label for status, metadata or tags.",
  registry: "badge",
  files: ["badge/(index)/index.tsx"],
  demos: [{ name: "badge-variants", title: "Variants and sizes" }],
  guidelines: [
    "`default` is the signature chip: a translucent zinc surface with white text. Use it for tags and skills.",
    "Use status variants for state only (Live, Failed), never for decoration.",
    "Pass `asChild` with an anchor to make a badge a link. It gets a hover state.",
  ],
  props: [
    {
      prop: "variant",
      values: "default · solid · outline · success · warning · danger · info",
      default: "default",
    },
    { prop: "size", values: "sm · md", default: "md" },
    { prop: "asChild", values: "boolean", default: "false" },
  ],
}
