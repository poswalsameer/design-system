import * as React from "react"

import { cn } from "@/helpers/cn"

type Columns = 1 | 2 | 3 | 5

const COLS: Record<Columns, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  5: "grid-cols-5",
}
const SM_COLS: Record<Columns, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  5: "sm:grid-cols-5",
}

/**
 * A grid of cells divided by 1px rules. Cells are transparent (so hover fills
 * stay subtle), and the last row is padded with blank ruled cells so the grid
 * always reads as a complete table at every breakpoint.
 */
export function RuledGrid({
  cols,
  smCols,
  children,
  className,
  md,
}: {
  cols: Columns
  smCols: Columns
  children: React.ReactNode
  className?: string
  /** Markdown for "Copy as .md" (grids don't convert cleanly on their own). */
  md?: string
}) {
  // toArray gives every element a stable key (its own, or one derived from its position in the JSX).
  const items = React.Children.toArray(children).filter(React.isValidElement)
  const fillers = (columns: number) => (columns - (items.length % columns)) % columns
  const base = fillers(cols)
  const sm = fillers(smCols)
  const cell = "border-r border-b border-border"

  return (
    <div
      data-md={md}
      className={cn("grid border-t border-l border-border", COLS[cols], SM_COLS[smCols], className)}
    >
      {items.map((child) => (
        <div key={child.key} className={cn(cell, "[&>*]:h-full")}>
          {child}
        </div>
      ))}
      {Array.from({ length: Math.max(base, sm) }, (_, i) => (
        <div
          key={`filler-${i}`}
          aria-hidden="true"
          className={cn(cell, i < base ? "block" : "hidden", i < sm ? "sm:block" : "sm:hidden")}
        />
      ))}
    </div>
  )
}
