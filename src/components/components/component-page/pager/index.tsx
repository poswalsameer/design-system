import Link from "next/link"

import { getAdjacentDocs } from "@/helpers/component-docs"

/** Previous / next component links at the bottom of a component page. */
export function Pager({ slug }: { slug: string }) {
  const { previous, next } = getAdjacentDocs(slug)

  return (
    <nav data-md-ignore className="grid grid-cols-2 border-b border-border text-sm">
      {previous ? (
        <Link
          href={`/components/${previous.slug}`}
          className="flex flex-col gap-1 px-6 py-6 transition-colors hover:bg-surface-subtle active:bg-surface"
        >
          <span className="text-xs text-subtle-foreground">Previous</span>
          <span className="font-medium text-foreground">{previous.name}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={`/components/${next.slug}`}
          className="flex flex-col items-end gap-1 border-l border-border px-6 py-6 transition-colors hover:bg-surface-subtle active:bg-surface"
        >
          <span className="text-xs text-subtle-foreground">Next</span>
          <span className="font-medium text-foreground">{next.name}</span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}
