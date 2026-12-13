import { TYPE_SCALE } from "@/constants/foundations/typography"

/** Every role rendered at its real size. Copies as a full Markdown table. */
export function TypeScale() {
  const markdown = [
    "| Role | Size / line-height · weight · tracking | Tailwind | Use |",
    "| --- | --- | --- | --- |",
    ...TYPE_SCALE.map((row) => `| ${row.name} | ${row.spec} | \`${row.tw}\` | ${row.use} |`),
  ].join("\n")

  return (
    <div
      data-md={markdown}
      className="flex flex-col divide-y divide-border-subtle border border-border"
    >
      {TYPE_SCALE.map((row) => (
        <div key={row.name} className="grid gap-2 p-4 sm:grid-cols-[160px_1fr] sm:gap-6">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium text-foreground">{row.name}</span>
            <span className="font-mono text-[11px] text-subtle-foreground">{row.spec}</span>
          </div>
          <div className={`${row.tw} truncate text-foreground`}>{row.sample}</div>
        </div>
      ))}
    </div>
  )
}
