import { SANS_WEIGHTS } from "@/constants/foundations/typography"

/** Specimens for the two typefaces. */
export function Typefaces() {
  return (
    <div
      data-md={
        "- **Sans** (`--font-sans`): Schibsted Grotesk. Weights 400, 500, 600, 700, 800.\n- **Mono** (`--font-mono`): Geist Mono, for code."
      }
      className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2"
    >
      <div className="flex flex-col gap-4 bg-background p-6">
        <div className="text-xs text-subtle-foreground">Sans · --font-sans</div>
        <div className="text-5xl font-medium tracking-tight text-foreground">Aa</div>
        <div className="text-base font-medium text-foreground">Schibsted Grotesk</div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground-secondary">
          {SANS_WEIGHTS.map((weight) => (
            <span key={weight.label} className={weight.className}>
              {weight.label}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4 bg-background p-6">
        <div className="text-xs text-subtle-foreground">Mono · --font-mono</div>
        <div className="font-mono text-5xl text-foreground">{"{}"}</div>
        <div className="font-mono text-base text-foreground">Geist Mono</div>
        <div className="font-mono text-sm text-foreground-secondary">const x = 0x1f; // 0O il1</div>
      </div>
    </div>
  )
}
