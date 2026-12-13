import Link from "next/link"

import { SITE_URL } from "@/constants/site"
import { Section } from "@/components/common/section"
import { RuledGrid } from "@/components/common/ruled-grid"
import { FOUNDATION_LINKS } from "@/constants/navigation"

export function FoundationLinks() {
  return (
    <Section id="foundations" title="Foundations">
      <RuledGrid
        cols={2}
        smCols={5}
        md={FOUNDATION_LINKS.map((link) => `- [${link.title}](${SITE_URL}${link.href})`).join("\n")}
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
  )
}
