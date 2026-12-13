import * as React from "react"

export function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-base font-medium text-foreground">{children}</h3>
}
