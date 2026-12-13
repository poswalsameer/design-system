import * as React from "react"

/** Token names, class names and values in prose and tables. */
export function Mono({ children }: { children: React.ReactNode }) {
  return <code className="font-mono text-[12.5px] text-foreground">{children}</code>
}
