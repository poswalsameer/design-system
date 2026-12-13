import type { ComponentDoc } from "@/types/docs"

export const CODE_BLOCK_DOC: ComponentDoc = {
  slug: "code-block",
  name: "Code block",
  description: "Syntax-highlighted code, rendered on the server with Shiki and colored by tokens.",
  registry: "code-block",
  files: ["code-block/(index)/index.tsx", "code-block/copy-button/index.tsx"],
  demos: [
    { name: "code-block-default", title: "With title and line numbers" },
    { name: "code-block-collapsible", title: "Collapsible" },
  ],
  guidelines: [
    '`CodeBlock` highlights synchronously, so it works in any page with no `"use cache"` or `<Suspense>` needed, with or without Next.js Cache Components. Rendered on the server it adds no client JS beyond the copy button (and Collapsible when `collapsible` is on).',
    "Colors come from the `--code-*` tokens and follow the active background theme.",
    "Use `collapsible` for long files, configs and logs. It is built on the Collapsible component, which installs with it. The header is the toggle (the copy button never toggles), the chevron rotates, and the body opens to at most 480px and scrolls inside, so the open animation always travels the same distance.",
    "Opening takes 240ms with ease-in-out (it grows on screen); closing takes 180ms with ease-out (exits are faster). Under reduced motion it snaps open with a fade.",
    "Use `InlineCode` for identifiers in prose.",
  ],
  props: [
    { prop: "code", values: "string" },
    {
      prop: "lang",
      values: "tsx · ts · js · jsx · json · css · html · bash · markdown · text",
      default: "tsx",
    },
    { prop: "title", values: "string" },
    { prop: "showLineNumbers", values: "boolean", default: "false" },
    { prop: "copyable", values: "boolean", default: "true" },
    { prop: "collapsible", values: "boolean", default: "false" },
    { prop: "defaultOpen", values: "boolean (with collapsible)", default: "false" },
  ],
}
