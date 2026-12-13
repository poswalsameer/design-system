"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { cn } from "@/helpers/cn"

/**
 * Copies `value` to the clipboard. Feedback is driven by a `data-copied`
 * attribute set on click (no React state), so both icons live in the DOM
 * and CSS swaps them.
 */
function CodeBlockCopyButton({
  value,
  className,
  ...props
}: React.ComponentProps<"button"> & { value: string }) {
  return (
    <button
      type="button"
      data-slot="code-block-copy"
      aria-label="Copy code"
      onClick={async (event) => {
        const button = event.currentTarget
        try {
          await navigator.clipboard.writeText(value)
        } catch {
          return // Clipboard can be unavailable (insecure context, denied permission).
        }
        button.dataset.copied = "true"
        window.setTimeout(() => delete button.dataset.copied, 1500)
      }}
      className={cn(
        "group/copy relative inline-flex size-7 cursor-pointer items-center justify-center text-muted-foreground",
        "transition-[color,background-color,scale] duration-150 ease-out hover:bg-surface-subtle hover:text-foreground active:scale-(--press-scale-icon) active:duration-(--motion-duration-press)",
        "outline-none focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
      {...props}
    >
      <CopyIcon className="size-3.5 transition-opacity duration-150 group-data-copied/copy:opacity-0" />
      <CheckIcon className="absolute size-3.5 opacity-0 transition-opacity duration-150 group-data-copied/copy:opacity-100" />
      <span className="sr-only" aria-live="polite">
        <span className="hidden group-data-copied/copy:inline">Copied</span>
      </span>
    </button>
  )
}

export { CodeBlockCopyButton }
