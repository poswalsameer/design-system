import * as React from "react"

import { CopyMarkdown } from "@/components/common/copy-markdown"

/** The title block at the top of every page: eyebrow, title, description and "Copy as .md". */
export function DocsHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string
  title: string
  description: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <header className="flex flex-col gap-3 border-b border-border px-6 pt-10 pb-8">
      {eyebrow && (
        <div data-md-ignore className="text-xs text-subtle-foreground">
          {eyebrow}
        </div>
      )}
      <h1 className="animate-blur-in text-2xl font-medium tracking-tight text-foreground">
        {title}
      </h1>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="max-w-xl animate-blur-in text-sm text-pretty text-foreground-secondary [animation-delay:40ms] md:text-base">
            {description}
          </p>
          {children}
        </div>
        <div data-md-ignore className="shrink-0">
          <CopyMarkdown />
        </div>
      </div>
    </header>
  )
}
