import { RADIUS_SAMPLES } from "@/constants/foundations/borders"

export function RadiusSamples() {
  return (
    <div data-md-ignore className="grid gap-3 sm:grid-cols-4">
      {RADIUS_SAMPLES.map((name) => (
        <div
          key={name}
          className="flex h-20 items-end border border-border p-3 text-xs text-muted-foreground"
        >
          {name} · 0px
        </div>
      ))}
    </div>
  )
}
