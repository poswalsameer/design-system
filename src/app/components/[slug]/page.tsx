import type { Metadata } from "next"
import { cacheLife } from "next/cache"
import { notFound } from "next/navigation"
import { Pager } from "@/components/pager"
import { DEMOS } from "@/constants/demos"
import { Mono } from "@/components/common/mono"
import { Guidelines } from "@/components/guidelines"
import { Table } from "@/components/common/table"
import { readDemoSource } from "@/functions/source"
import { installCommand } from "@/helpers/registry"
import { Section } from "@/components/common/section"
import { Preview } from "@/components/common/preview"
import { SourceFiles } from "@/components/source-files"
import { COMPONENT_DOCS } from "@/constants/components"
import { getComponentDoc } from "@/helpers/component-docs"
import { CodeBlock } from "@/components/code-block/(index)"
import { DocsHeader } from "@/components/common/docs-header"

// Every component page is built from `slug`, so the route can't share one App Shell
// across links. Opting out of instant-navigation validation silences that insight;
// the pages are still fully prerendered (see generateStaticParams).
export const instant = false

export function generateStaticParams() {
  return COMPONENT_DOCS.map((doc) => ({ slug: doc.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const doc = getComponentDoc(slug)
  return doc ? { title: doc.name, description: doc.description } : {}
}

export default async function ComponentPage({ params }: PageProps<"/components/[slug]">) {
  "use cache"
  cacheLife("max")

  const { slug } = await params
  const doc = getComponentDoc(slug)
  if (!doc) notFound()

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
    </>
  )
}
