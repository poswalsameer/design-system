import Link from "next/link"

import { SITE_URL } from "@/constants/site"
import { Mono } from "@/components/common/mono"
import { Prose } from "@/components/common/prose"
import { Section } from "@/components/common/section"
import { RuledGrid } from "@/components/common/ruled-grid"
import { COMPONENT_DOCS } from "@/constants/components/(index)"

export function ComponentLinks() {
  return (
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
  )
}
