import * as React from "react"

import { cn } from "@/helpers/cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn("animate-pulse bg-skeleton", className)}
      {...props}
    />
  )
}

export { Skeleton }
