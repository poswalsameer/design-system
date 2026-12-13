import { Mono } from "@/components/common/mono"
import { Section } from "@/components/common/section"
import { installCommand } from "@/helpers/registry"
import { SubHeading } from "@/components/common/sub-heading"
import { CodeBlock } from "@/components/components/code-block/(index)"
import { CSS_SNIPPET, FONT_SNIPPET, PLAIN_CSS_SNIPPET } from "@/constants/getting-started/overview"

export function QuickStart() {
  return (
    <Section
      id="quick-start"
      title="Quick start"
      description="For React and Tailwind v4 projects. Any shadcn-initialized app works."
    >
      <div className="flex flex-col gap-3">
        <SubHeading>1. Install the tokens</SubHeading>
        <CodeBlock code={installCommand("tokens")} lang="bash" />
        <p className="text-xs text-muted-foreground">
          Adds <Mono>styles/sp-tokens.css</Mono> (CSS variables) and{" "}
          <Mono>styles/sp-theme.css</Mono> (the Tailwind mapping and keyframes).
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <SubHeading>2. Import the theme after Tailwind</SubHeading>
        <CodeBlock code={CSS_SNIPPET} lang="css" />
      </div>
      <div className="flex flex-col gap-3">
        <SubHeading>3. Load the fonts</SubHeading>
        <CodeBlock code={FONT_SNIPPET} lang="tsx" title="fonts/index.ts · app/layout.tsx" />
      </div>
      <div className="flex flex-col gap-3">
        <SubHeading>4. Add components</SubHeading>
        <CodeBlock code={installCommand("button")} lang="bash" />
      </div>
      <div className="flex flex-col gap-3">
        <SubHeading>No React? Use the tokens directly</SubHeading>
        <CodeBlock code={PLAIN_CSS_SNIPPET} lang="html" />
      </div>
    </Section>
  )
}
