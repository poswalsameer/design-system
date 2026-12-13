"use client"

import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/components/button/(index)"
import { copyPageAsMarkdown } from "@/functions/copy-markdown"

/**
 * Copies the current page as Markdown for AI agents. Both labels share one
 * grid cell, so the button never changes width; `data-copied` (set by
 * copyPageAsMarkdown) cross-fades them with a 2px blur.
 */
export function CopyMarkdown() {
  const label =
    "col-start-1 row-start-1 flex items-center justify-center gap-1.5 transition-[opacity,filter] duration-150 ease-out"

  return (
    <Button
      variant="outline"
      size="sm"
      aria-label="Copy page as Markdown"
      onClick={(event) => copyPageAsMarkdown(event.currentTarget)}
      className="group/copy shrink-0 gap-1.5 px-2.5"
    >
      <span className="grid">
        <span
          className={`${label} group-data-copied/copy:opacity-0 group-data-copied/copy:blur-[2px]`}
        >
          <CopyIcon /> Copy as .md
        </span>
        <span
          aria-hidden="true"
          className={`${label} opacity-0 blur-[2px] group-data-copied/copy:opacity-100 group-data-copied/copy:blur-none`}
        >
          <CheckIcon /> Copied
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        <span className="hidden group-data-copied/copy:inline">Copied page as Markdown</span>
      </span>
    </Button>
  )
}
