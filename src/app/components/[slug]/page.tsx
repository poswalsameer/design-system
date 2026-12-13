import type { Metadata } from "next"
import { cacheLife } from "next/cache"
import { notFound } from "next/navigation"

import { getComponentDoc } from "@/helpers/component-docs"
import { COMPONENT_DOCS } from "@/constants/components/(index)"
import { ComponentPage } from "@/components/components/component-page/(index)"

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

export default async function Page({ params }: PageProps<"/components/[slug]">) {
  "use cache"
  cacheLife("max")

  const { slug } = await params
  const doc = getComponentDoc(slug)
  if (!doc) notFound()

  return <ComponentPage doc={doc} />
}
