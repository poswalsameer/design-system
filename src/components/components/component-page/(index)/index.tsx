import type { ComponentDoc } from "@/types/docs"
import { DEMOS } from "@/constants/demos"
import { Mono } from "@/components/common/mono"
import { Table } from "@/components/common/table"
import { readDemoSource } from "@/functions/source"
import { installCommand } from "@/helpers/registry"
import { Section } from "@/components/common/section"
import { Preview } from "@/components/common/preview"
import { DocsHeader } from "@/components/common/docs-header"
import { Toaster } from "@/components/components/toast/(index)"
import { CodeBlock } from "@/components/components/code-block/(index)"
import { Pager } from "@/components/components/component-page/pager"
import { Guidelines } from "@/components/components/component-page/guidelines"
import { SourceFiles } from "@/components/components/component-page/source-files"

/** The page template every component shares: install, demos, guidelines, API, source, pager. */
export function ComponentPage({ doc }: { doc: ComponentDoc }) {
  return (
    <>
      <DocsHeader eyebrow="Components" title={doc.name} description={doc.description} />

      <Section id="install" title="Installation">
        <CodeBlock code={installCommand(doc.registry)} lang="bash" />
        <p className="text-xs text-muted-foreground">
          Installs the component, its dependencies and the design tokens.
        </p>
      </Section>

      {doc.demos.map((demo) => {
        const Demo = DEMOS[demo.name]
        return (
          <Section key={demo.name} id={demo.name} title={demo.title} description={demo.description}>
            <Preview code={readDemoSource(doc.slug, demo.name)}>
              <Demo />
            </Preview>
          </Section>
        )
      })}

      <Section id="guidelines" title="Guidelines">
        <Guidelines items={doc.guidelines} />
      </Section>

      {doc.props && (
        <Section id="api" title="API">
          <Table
            head={["Prop", "Values", "Default"]}
            rows={doc.props.map((row) => ({
              key: row.prop,
              cells: [
                <Mono key="prop">{row.prop}</Mono>,
                row.values,
                row.default ? <Mono key="default">{row.default}</Mono> : "—",
              ],
            }))}
          />
        </Section>
      )}

      <Section
        id="source"
        title="Source"
        description="Copy it in by hand if you're not using the shadcn CLI."
      >
        <SourceFiles files={doc.files} />
      </Section>

      <Pager slug={doc.slug} />

      {/* Only the Toast page fires toasts, so the toaster (and Sonner) isn't mounted site-wide. */}
      {doc.slug === "toast" && <Toaster />}
    </>
  )
}
