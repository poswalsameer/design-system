import { Mono } from "@/components/common/mono"
import { Prose } from "@/components/common/prose"

/** Renders `backticks` in a guideline as code. */
function GuidelineText({ text }: { text: string }) {
  return text
    .split(/(`[^`]+`)/g)
    .map((part, i) => (part.startsWith("`") ? <Mono key={i}>{part.slice(1, -1)}</Mono> : part))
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
