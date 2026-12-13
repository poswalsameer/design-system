import * as React from "react"

import { cn } from "@/helpers/cn"

/** A ruled page section: full-width bottom border, 24px gutter. */
export function Section({
  id,
  title,
  description,
  children,
  className,
}: {
  id?: string
  title?: string
  description?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={cn("flex flex-col gap-5 border-b border-border px-6 py-8", className)}
    >
      {(title || description) && (
        <div className="flex flex-col gap-1.5">
          {title && (
            <h2 className="scroll-mt-20 text-xl font-medium text-foreground">
              {id ? (
                <a href={`#${id}`} className="outline-none focus-visible:underline">
                  {title}
                </a>
              ) : (
                title
              )}
            </h2>
          )}
          {description && (
            <p className="max-w-2xl text-sm text-pretty text-muted-foreground">{description}</p>
          )}
        </div>
      )}
      {children}
    </section>
  )
}
