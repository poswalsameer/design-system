import { Mono } from "@/components/common/mono"
import { cn } from "@/helpers/cn"
import { BORDER_STRENGTHS } from "@/constants/foundations/borders"

export function BorderStrengths() {
  const markdown = BORDER_STRENGTHS.map(
    (border) => `- **${border.name}** (\`${border.className}\`): ${border.use}`
  ).join("\n")

  return (
    <div data-md={markdown} className="grid gap-3 sm:grid-cols-3">
      {BORDER_STRENGTHS.map((border) => (
        <div
          key={border.className}
          className={cn("flex flex-col gap-1 border p-4", border.className)}
        >
          <span className="text-sm font-medium text-foreground">{border.name}</span>
          <Mono>{border.className}</Mono>
          <span className="text-xs text-muted-foreground">{border.use}</span>
        </div>
      ))}
    </div>
  )
}
