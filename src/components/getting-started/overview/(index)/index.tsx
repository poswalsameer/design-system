import { VERSION } from "@/constants/site"
import { Badge } from "@/components/components/badge/(index)"
import { DocsHeader } from "@/components/common/docs-header"
import { COMPONENT_DOCS } from "@/constants/components/(index)"
import { OVERVIEW_TAGS } from "@/constants/getting-started/overview"
import { QuickStart } from "@/components/getting-started/overview/quick-start"
import { Principles } from "@/components/getting-started/overview/principles"
import { ComponentLinks } from "@/components/getting-started/overview/component-links"
import { FoundationLinks } from "@/components/getting-started/overview/foundation-links"

export function OverviewPage() {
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
      <Principles />
      <QuickStart />
      <FoundationLinks />
      <ComponentLinks />
    </>
  )
}
