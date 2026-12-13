import * as React from "react"

import { cn } from "@/helpers/cn"

/** Body copy with the system's link and list styles. */
export function Prose({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex max-w-2xl flex-col gap-3 text-sm leading-relaxed text-foreground-secondary",
        "[&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-2",
        "[&_ul]:ml-4 [&_ul]:flex [&_ul]:list-outside [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1.5 [&_li]:pl-1 [&_li]:marker:text-subtle-foreground",
        className
      )}
    >
      {children}
    </div>
  )
}
