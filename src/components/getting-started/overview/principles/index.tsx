import { Section } from "@/components/common/section"
import { RuledGrid } from "@/components/common/ruled-grid"
import { PRINCIPLES } from "@/constants/getting-started/overview"

export function Principles() {
  return (
    <Section id="principles" title="Principles">
      <RuledGrid
        cols={1}
        smCols={2}
        md={PRINCIPLES.map(([title, body]) => `- **${title}**: ${body}`).join("\n")}
      >
        {PRINCIPLES.map(([title, body]) => (
          <div key={title} className="flex flex-col gap-1.5 p-5">
            <span className="text-base font-medium text-foreground">{title}</span>
            <span className="text-sm leading-relaxed text-foreground-secondary">{body}</span>
          </div>
        ))}
      </RuledGrid>
    </Section>
  )
}
