import type { ComponentDoc } from "@/types/docs"

export const CODE_BLOCK_DOC: ComponentDoc = {
  slug: "code-block",
  name: "Code block",
  description: "Syntax-highlighted code, rendered on the server with Shiki and colored by tokens.",
  registry: "code-block",
  files: ["code-block/(index)/index.tsx", "code-block/copy-button/index.tsx"],
  demos: [{ name: "code-block-default", title: "With title and line numbers" }],
  guidelines: [
    "`CodeBlock` is an async server component, so highlighting adds no client JS. The copy button is the only client part.",
    "Colors come from the `--code-*` tokens and follow the active background theme.",
    "Use `InlineCode` for identifiers in prose.",
  ],
  props: [
    { prop: "code", values: "string" },
    { prop: "lang", values: "any Shiki language", default: "tsx" },
    { prop: "title", values: "string" },
    { prop: "showLineNumbers", values: "boolean", default: "false" },
    { prop: "copyable", values: "boolean", default: "true" },
  ],
}
