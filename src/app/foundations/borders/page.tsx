import type { Metadata } from "next"

import { Mono } from "@/components/common/mono"
import { Prose } from "@/components/common/prose"
import { Table } from "@/components/common/table"
import { RADIUS_ROWS } from "@/constants/borders"
import { Section } from "@/components/common/section"
import { FocusSamples } from "@/components/focus-samples"
import { RadiusSamples } from "@/components/radius-samples"
import { DocsHeader } from "@/components/common/docs-header"
import { BorderStrengths } from "@/components/border-strengths"
import { ElevationSamples } from "@/components/elevation-samples"

export const metadata: Metadata = { title: "Borders & radius" }

export default function BordersPage() {
  return (
    <>
      <DocsHeader
        eyebrow="Foundations"
        title="Borders & radius"
        description="Hairlines and square corners. Every border is 1px and every corner is square, on badges, buttons, tooltips, popovers and swatches alike."
      />

      <Section
        id="borders"
        title="Borders"
        description="Use one width only: 1px. Pick the strength by role."
      >
        <BorderStrengths />
      </Section>

      <Section
        id="radius"
        title="Radius"
        description="Zero, everywhere, with no exceptions and no override. Square corners are part of the identity, so the system doesn't offer softer radii."
      >
        <RadiusSamples />
        <Table
          head={["Token", "Value", "Applies to"]}
          rows={RADIUS_ROWS.map((row) => ({
            key: row.token,
            cells: [<Mono key="token">{row.token}</Mono>, row.value, row.appliesTo],
          }))}
        />
        <Prose>
          <ul>
            <li>
              Don&apos;t add <Mono>rounded-*</Mono> classes. They resolve to 0 anyway, so they only
              add noise.
            </li>
            <li>
              No pills, circles or rounded avatars. <Mono>rounded-full</Mono> is off-system.
            </li>
            <li>
              Don&apos;t override <Mono>--radius</Mono>. It isn&apos;t a theming knob.
            </li>
          </ul>
        </Prose>
      </Section>

      <Section
        id="elevation"
        title="Elevation"
        description="The UI is flat. Borders give structure, and only floating layers get a shadow."
      >
        <ElevationSamples />
        <Prose>
          <ul>
            <li>
              <Mono>shadow-popover</Mono> is for tooltips, menus, dialogs and toasts only. Cards
              never get a shadow.
            </li>
            <li>On the white theme the shadow is much lighter (18% instead of 60%).</li>
          </ul>
        </Prose>
      </Section>

      <Section
        id="focus"
        title="Focus"
        description="One focus treatment across the system: a 1px ring offset by 2px, shown only for keyboard focus."
      >
        <FocusSamples />
        <Prose>
          <ul>
            <li>
              Controls:{" "}
              <Mono>
                focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ring
              </Mono>
              .
            </li>
            <li>
              Inputs and select triggers switch their border to <Mono>border-ring</Mono> instead of
              drawing an outline.
            </li>
          </ul>
        </Prose>
      </Section>
    </>
  )
}
