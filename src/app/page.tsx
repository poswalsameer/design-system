import Link from "next/link"
import { cacheLife } from "next/cache"

import { Mono } from "@/components/common/mono"
import { Badge } from "@/components/badge/(index)"
import { Prose } from "@/components/common/prose"
import { VERSION, SITE_URL } from "@/constants/site"
import { Section } from "@/components/common/section"
import { installCommand } from "@/helpers/registry"
import { COMPONENT_DOCS } from "@/constants/components"
import { CodeBlock } from "@/components/code-block/(index)"
import { RuledGrid } from "@/components/common/ruled-grid"
import { DocsHeader } from "@/components/common/docs-header"
import { FOUNDATION_LINKS } from "@/constants/navigation"
import { SubHeading } from "@/components/common/sub-heading"
import {
  CSS_SNIPPET,
  FONT_SNIPPET,
  OVERVIEW_TAGS,
  PLAIN_CSS_SNIPPET,
  PRINCIPLES,
} from "@/constants/overview"

export default async function OverviewPage() {
  "use cache"
  cacheLife("max")

  const tags = [`v${VERSION}`, `${COMPONENT_DOCS.length} components`, ...OVERVIEW_TAGS]

  return (
    <>
      <DocsHeader
        eyebrow="Getting started"
        title="Design System"
        description="The shared visual language for everything I build."
      >
        <div className="flex flex-wrap gap-2 pt-1" data-md={tags.join(" · ")}>
          {tags.map((tag) => (
            <Badge key={tag} size="sm">
              {tag}
            </Badge>
          ))}
        </div>
      </DocsHeader>

      <Section id="principles" title="Principles">
        <RuledGrid
          cols={1}
          smCols={2}
          md={PRINCIPLES.map(([title, body]) => `- **${title}**: ${body}`).join("\n")}
        >
          {PRINCIPLES.map(([title, body]) => (
            <div key={title} className="flex flex-col gap-1.5 p-5">
              <span className="text-base font-medium text-foreground">{title}</span>
              <span className="text-sm leading-relaxed text-foreground-secondary">{body}</span>
            </div>
          ))}
        </RuledGrid>
      </Section>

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

      <Section id="foundations" title="Foundations">
        <RuledGrid
          cols={2}
          smCols={5}
          md={FOUNDATION_LINKS.map((link) => `- [${link.title}](${SITE_URL}${link.href})`).join(
            "\n"
          )}
        >
          {FOUNDATION_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block p-4 text-sm font-medium text-foreground transition-colors hover:bg-surface-subtle active:bg-surface"
            >
              {link.title}
            </Link>
          ))}
        </RuledGrid>
      </Section>

      <Section id="components" title="Components">
        <RuledGrid
          cols={2}
          smCols={3}
          md={COMPONENT_DOCS.map(
            (doc) => `- [${doc.name}](${SITE_URL}/components/${doc.slug}): ${doc.description}`
          ).join("\n")}
        >
          {COMPONENT_DOCS.map((doc) => (
            <Link
              key={doc.slug}
              href={`/components/${doc.slug}`}
              className="flex flex-col gap-1 p-4 transition-colors hover:bg-surface-subtle active:bg-surface"
            >
              <span className="text-sm font-medium text-foreground">{doc.name}</span>
              <span className="line-clamp-2 text-xs text-muted-foreground">{doc.description}</span>
            </Link>
          ))}
        </RuledGrid>
        <Prose>
          <p>
            Every component is plain source you own. The CLI copies it into{" "}
            <Mono>components/&lt;name&gt;/(index)/index.tsx</Mono>, and you can edit it from there.
          </p>
        </Prose>
      </Section>
    </>
  )
}
