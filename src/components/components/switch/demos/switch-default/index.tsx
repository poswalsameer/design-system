import { Label } from "@/components/components/label/(index)"
import { Switch } from "@/components/components/switch/(index)"

const settings = [
  { id: "sounds", label: "Interface sounds", hint: "Clicks and window sounds", on: true },
  { id: "motion", label: "Reduce motion", hint: "Skip entrance animations", on: false },
  {
    id: "beta",
    label: "Beta features",
    hint: "Unavailable on this plan",
    on: false,
    disabled: true,
  },
]

export default function SwitchDefault() {
  return (
    <div className="flex w-full max-w-sm flex-col divide-y divide-border border-y border-border">
      {settings.map((s) => (
        <div key={s.id} className="flex items-center justify-between gap-4 py-3">
          <div className="grid gap-1">
            <Label htmlFor={s.id} className="peer-disabled:opacity-50">
              {s.label}
            </Label>
            <p className="text-xs text-muted-foreground">{s.hint}</p>
          </div>
          <Switch id={s.id} defaultChecked={s.on} disabled={s.disabled} />
        </div>
      ))}
    </div>
  )
}
