import type { Metadata } from "next"

import { Mono } from "@/components/common/mono"
import { Prose } from "@/components/common/prose"
import { Table } from "@/components/common/table"
import { PressDemo } from "@/components/press-demo"
import { Section } from "@/components/common/section"
import { BlurInReplay } from "@/components/blur-in-replay"
import { DocsHeader } from "@/components/common/docs-header"
import { ANIMATION_UTILITIES, MOTION_TOKENS } from "@/constants/motion"

export const metadata: Metadata = { title: "Motion" }

export default function MotionPage() {
  return (
    <>
      <DocsHeader
        eyebrow="Foundations"
        title="Motion"
        description="Quiet and tactile. Things press in when touched, content blurs in instead of sliding, and nothing bounces. Every animation respects prefers-reduced-motion."
      />

      <Section id="tokens" title="Tokens">
        <Table
          head={["Token", "Value", "Use"]}
          rows={MOTION_TOKENS.map((row) => ({
            key: row.token,
            cells: [<Mono key="token">{row.token}</Mono>, row.value, row.use],
          }))}
        />
      </Section>

      <Section
        id="press"
        title="Press"
        description="The system's most recognizable interaction. Feedback starts on pointer-down: the press lands in 100ms and releases in 150ms. Small targets press further (0.94) than wide ones (0.97)."
      >
        <div data-md-ignore>
          <PressDemo />
        </div>
        <Prose>
          <p>
            <Mono>
              transition-[scale] duration-150 ease-out active:scale-(--press-scale)
              active:duration-(--motion-duration-press)
            </Mono>
          </p>
        </Prose>
      </Section>

      <Section
        id="blur-in"
        title="Blur-fade entrance"
        description="Two strengths. Page entrance: a 6px blur and 6px rise over 400ms, staggered 40ms apart. It is seen once, so it can take its time. Tab content: a 2px blur and 4px rise over 240ms (animate-content-in), because it is seen dozens of times."
      >
        <div data-md-ignore>
          <BlurInReplay />
        </div>
        <Prose>
          <p>
            <Mono>animate-blur-in</Mono> with{" "}
            <Mono>animation-delay: calc(var(--motion-stagger) * n)</Mono>
          </p>
        </Prose>
      </Section>

      <Section
        id="popovers"
        title="Popovers"
        description="Floating layers grow from their trigger (origin-aware), going from 0.97 to 1 scale with a small rise. Dialogs are the exception: they scale from the center. Exits always use ease-out and run faster than entrances."
      >
        <Table
          head={["Utility", "Effect"]}
          rows={ANIMATION_UTILITIES.map((row) => ({
            key: row.utility,
            cells: [<Mono key="utility">{row.utility}</Mono>, row.effect],
          }))}
        />
      </Section>

      <Section id="rules" title="Rules">
        <Prose>
          <ul>
            <li>
              Animate only <Mono>opacity</Mono>, <Mono>transform</Mono>/<Mono>scale</Mono> and{" "}
              <Mono>filter</Mono>. Never animate layout.
            </li>
            <li>
              Never use <Mono>ease-in</Mono>: it starts slowly, at exactly the moment the user is
              watching.
            </li>
            <li>Keep UI animation under 300ms. Only rare page-load entrances may take longer.</li>
            <li>
              Don&apos;t animate keyboard-triggered or high-frequency actions (command palettes,
              list navigation).
            </li>
            <li>
              No overshoot or bounce. Springs for future gesture-driven components (sheets, drag)
              use critical damping (Apple&apos;s damping 1.0, response 0.3–0.4).
            </li>
            <li>
              Reduced motion keeps opacity fades but drops scale, rise, blur and press feedback.
            </li>
            <li>
              Hover effects that move things (image zoom) only apply under{" "}
              <Mono>@media (hover: hover) and (pointer: fine)</Mono>.
            </li>
            <li>
              Theme changes cross-fade with <Mono>document.startViewTransition</Mono>.
            </li>
          </ul>
        </Prose>
      </Section>
    </>
  )
}
