import type { Metadata } from "next"

import { Mono } from "@/components/common/mono"
import { Prose } from "@/components/common/prose"
import { Table } from "@/components/common/table"
import { Section } from "@/components/common/section"
import { ColorSwatch } from "@/components/color-swatch"
import { DocsHeader } from "@/components/common/docs-header"
import { ExperienceEntry } from "@/components/experience-entry"
import { BackgroundPicker } from "@/components/background-picker"
import { BACKGROUND_THEME_ROWS, COLOR_TOKEN_GROUPS } from "@/constants/colors"

export const metadata: Metadata = { title: "Colors" }

export default function ColorsPage() {
  return (
    <>
      <DocsHeader
        eyebrow="Foundations"
        title="Colors"
        description="Monochrome zinc on a themeable background. Every color is a semantic token. Components never reference raw zinc values, which is what lets one set of components work on all five backgrounds."
      />

      <Section
        id="backgrounds"
        title="Background themes"
        description="Five backgrounds. The dark ones share every token except --background. White switches the whole set to light values. Click one to preview this site."
      >
        <div data-md-ignore>
          <BackgroundPicker />
        </div>
        <Table
          head={["Theme", "data-theme", "--background", "Mode"]}
          rows={BACKGROUND_THEME_ROWS.map((row) => ({
            key: row.name,
            cells: [
              row.name,
              <Mono key="attribute">{row.attribute}</Mono>,
              <Mono key="background">{row.background}</Mono>,
              row.mode,
            ],
          }))}
        />
      </Section>

      {COLOR_TOKEN_GROUPS.map((group) => (
        <Section key={group.id} id={group.id} title={group.title} description={group.description}>
          <Table
            head={["Swatch", "Token", "Tailwind", "Dark", "Light", "Use"]}
            rows={group.tokens.map((token) => ({
              key: token.name,
              cells: [
                <ColorSwatch key="swatch" token={token} />,
                <Mono key="name">{token.name}</Mono>,
                <Mono key="tw">{token.tw}</Mono>,
                <span key="dark" className="font-mono text-xs whitespace-nowrap">
                  {token.dark}
                </span>,
                <span key="light" className="font-mono text-xs whitespace-nowrap">
                  {token.light}
                </span>,
                <span key="use" className="text-muted-foreground">
                  {token.use}
                </span>,
              ],
            }))}
          />
        </Section>
      ))}

      <Section
        id="in-use"
        title="Hierarchy in use"
        description="A work-experience entry, built from tokens only."
      >
        <ExperienceEntry />
        <Prose>
          <ul>
            <li>
              Never use raw <Mono>zinc-*</Mono> or <Mono>white</Mono> classes in product code. They
              break the white theme.
            </li>
            <li>
              The shadcn names (<Mono>bg-muted</Mono>, <Mono>bg-accent</Mono>, <Mono>bg-card</Mono>,{" "}
              <Mono>bg-destructive</Mono>) are aliased, so stock shadcn components pick up the brand
              too.
            </li>
          </ul>
        </Prose>
      </Section>
    </>
  )
}
