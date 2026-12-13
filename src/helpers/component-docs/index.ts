import { COMPONENT_DOCS } from "@/constants/components/(index)"

export function getComponentDoc(slug: string) {
  return COMPONENT_DOCS.find((doc) => doc.slug === slug)
}

/** The components before and after `slug` in sidebar order. */
export function getAdjacentDocs(slug: string) {
  const index = COMPONENT_DOCS.findIndex((doc) => doc.slug === slug)
  return {
    previous: index > 0 ? COMPONENT_DOCS[index - 1] : undefined,
    next: index >= 0 ? COMPONENT_DOCS[index + 1] : undefined,
  }
}
