import { Mono } from "@/components/common/mono"
import { SPACING_STEPS } from "@/constants/foundations/spacing"

/** The spacing steps drawn as bars, 2x scale. */
export function SpacingScale() {
  return (
    <div data-md-ignore className="flex flex-col gap-2">
      {SPACING_STEPS.map(({ step, px }) => (
        <div key={step} className="grid grid-cols-[48px_56px_1fr] items-center gap-4 text-sm">
          <Mono>{step}</Mono>
          <span className="font-mono text-xs text-muted-foreground">{px}px</span>
          <span className="block h-3 bg-surface-active" style={{ width: px * 2 }} />
        </div>
      ))}
    </div>
  )
}
