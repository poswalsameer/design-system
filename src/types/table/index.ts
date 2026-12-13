import type { ReactNode } from "react"

export type TableRow = {
  /** Stable, data-derived key (e.g. a token or prop name) */
  key: string
  /** One cell per column, in the same order as `head` */
  cells: ReactNode[]
}
