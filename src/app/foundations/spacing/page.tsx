import type { Metadata } from "next"

import { Mono } from "@/components/common/mono"
import { Prose } from "@/components/common/prose"
import { Table } from "@/components/common/table"
import { Section } from "@/components/common/section"
import { SpacingScale } from "@/components/spacing-scale"
import { DocsHeader } from "@/components/common/docs-header"
import { RuledColumnSketch } from "@/components/ruled-column-sketch"
import { CONTROL_SIZES, LAYOUT_RHYTHM } from "@/constants/spacing"

export const metadata: Metadata = { title: "Spacing & layout" }

export default function SpacingPage() {
  return (
    <>
      <DocsHeader
        eyebrow="Foundations"
        title="Spacing & layout"
        description="A 4px grid using Tailwind's default spacing scale. The layout is a narrow ruled column: content sits between hairlines instead of inside boxes."
      />

      <Section
        id="scale"
        title="Scale"
        description="Use the Tailwind steps below. Avoid arbitrary values."
      >
        <SpacingScale />
      </Section>

      <Section
        id="rhythm"
        title="Layout rhythm"
        description="The spacing values that give every project the same cadence. Reuse them instead of picking new ones."
      >
        <Table
          head={["Role", "Value", "Notes"]}
          rows={LAYOUT_RHYTHM.map((row) => ({
            key: row.role,
            cells: [
              row.role,
              <Mono key="value">{row.value}</Mono>,
              <span key="notes" className="text-muted-foreground">
                {row.notes}
              </span>,
            ],
          }))}
        />
      </Section>

      <Section
        id="ruled-column"
        title="The ruled column"
        description="The signature layout: a centered column with hairline sides, and sections separated by full-width rules."
      >
        <RuledColumnSketch />
        <Prose>
          <ul>
            <li>
              Container: <Mono>mx-auto max-w-2xl border-x border-border</Mono> (on mobile, hide the
              side rules with <Mono>border-transparent sm:border-border</Mono>).
            </li>
            <li>
              Sections: <Mono>border-b border-border px-6 py-6</Mono>. Never nest bordered boxes
              inside sections when a rule will do.
            </li>
            <li>
              Wider apps (dashboards, docs) keep the same idea: one outer ruled frame, with panels
              split by 1px rules.
            </li>
          </ul>
        </Prose>
      </Section>

      <Section id="sizing" title="Control sizing">
        <Table
          head={["Size", "Height", "Used by"]}
          rows={CONTROL_SIZES.map((row) => ({
            key: row.size,
            cells: [row.size, <Mono key="height">{row.height}</Mono>, row.usedBy],
          }))}
        />
      </Section>
    </>
  )
}
