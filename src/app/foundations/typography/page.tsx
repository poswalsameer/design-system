import type { Metadata } from "next"

import { Mono } from "@/components/common/mono"
import { Prose } from "@/components/common/prose"
import { Typefaces } from "@/components/typefaces"
import { TypeScale } from "@/components/type-scale"
import { Section } from "@/components/common/section"
import { DocsHeader } from "@/components/common/docs-header"

export const metadata: Metadata = { title: "Typography" }

export default function TypographyPage() {
  return (
    <>
      <DocsHeader
        eyebrow="Foundations"
        title="Typography"
        description="Schibsted Grotesk for everything, Geist Mono for code. The scale is small and quiet: titles stay at medium weight and hierarchy comes from color as much as size."
      />

      <Section id="families" title="Typefaces">
        <Typefaces />
        <Prose>
          <ul>
            <li>Use 400 and 500. Keep 600–800 for numbers and stats.</li>
            <li>
              Content pages stay at or below 24px. Bigger marketing headlines can use{" "}
              <Mono>text-4xl font-medium tracking-tight</Mono>, but stay at medium weight.
            </li>
          </ul>
        </Prose>
      </Section>

      <Section id="scale" title="Type scale">
        <TypeScale />
      </Section>

      <Section id="links" title="Links and inline text">
        <div className="flex flex-col gap-3 border border-border p-6 text-sm text-foreground-secondary">
          <p>
            Links are always underlined with a 2px offset:{" "}
            <a href="#links" className="text-foreground underline underline-offset-2">
              Referrush
            </a>
            . Nothing else changes, not even the color.
          </p>
          <p>
            Inline code uses the surface:{" "}
            <code className="bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
              npx shadcn add
            </code>
          </p>
          <p className="text-xs text-muted-foreground">
            React.js | Next.js | Tailwind (tech stacks are pipe-separated captions)
          </p>
        </div>
        <Prose>
          <ul>
            <li>
              Links: <Mono>underline underline-offset-2</Mono>. Muted links (meta rows) stay{" "}
              <Mono>text-muted-foreground</Mono>.
            </li>
            <li>
              Lists: <Mono>list-disc list-outside ml-4</Mono>, items{" "}
              <Mono>pl-1 leading-relaxed</Mono>, markers <Mono>marker:text-subtle-foreground</Mono>.
            </li>
            <li>Use sentence case everywhere: buttons, titles and labels.</li>
          </ul>
        </Prose>
      </Section>
    </>
  )
}
