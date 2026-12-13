import type * as React from "react"

import { Mono } from "@/components/common/mono"
import { Prose } from "@/components/common/prose"

/** Renders `backticks` in a guideline as code. */
function GuidelineText({ text }: { text: string }) {
  const nodes: React.ReactNode[] = []
  let cursor = 0
  for (const match of text.matchAll(/`([^`]+)`/g)) {
    nodes.push(text.slice(cursor, match.index))
    nodes.push(<Mono key={match.index}>{match[1]}</Mono>)
    cursor = match.index + match[0].length
  }
  nodes.push(text.slice(cursor))
  return nodes
}

export function Guidelines({ items }: { items: string[] }) {
  return (
    <Prose>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <GuidelineText text={item} />
          </li>
        ))}
      </ul>
    </Prose>
  )
}
