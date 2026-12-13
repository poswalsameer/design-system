import { CodeBlock, InlineCode } from "@/components/components/code-block/(index)"

const code = `import { Button } from "@/components/components/button/(index)"

export function Hero() {
  // One inverted button per view
  return <Button size="lg">Get started</Button>
}`

export default function CodeBlockDefault() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <CodeBlock code={code} lang="tsx" title="components/hero.tsx" showLineNumbers />
      <p className="text-sm text-foreground-secondary">
        Inline: call <InlineCode>toast()</InlineCode> after mounting{" "}
        <InlineCode>{"<Toaster />"}</InlineCode>.
      </p>
    </div>
  )
}
