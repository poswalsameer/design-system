import { CodeBlock } from "@/components/components/code-block/(index)"

const config = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "css": "src/styles/globals.css",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/helpers/cn"
  },
  "registries": {
    "@sp": "https://design.sameerposwal.in/r/{name}.json"
  }
}`

export default function CodeBlockCollapsibleDemo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <CodeBlock code={config} lang="json" title="components.json" collapsible />
      <CodeBlock
        code={config}
        lang="json"
        title="components.json (open by default)"
        collapsible
        defaultOpen
      />
    </div>
  )
}
