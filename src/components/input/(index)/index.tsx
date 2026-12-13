import * as React from "react"

import { cn } from "@/helpers/cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-9 w-full min-w-0 border border-input bg-transparent px-3 text-sm text-foreground",
        "placeholder:text-subtle-foreground selection:bg-selection selection:text-selection-foreground",
        "transition-colors duration-150 ease-out outline-none",
        "hover:border-border-strong focus-visible:border-ring",
        "aria-invalid:border-danger",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Input }
