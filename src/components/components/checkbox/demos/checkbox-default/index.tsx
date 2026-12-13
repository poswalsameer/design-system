import { Checkbox } from "@/components/components/checkbox/(index)"
import { Label } from "@/components/components/label/(index)"

export default function CheckboxDefault() {
  return (
    <div className="grid gap-5">
      <div className="flex items-start gap-3">
        <Checkbox id="terms" defaultChecked className="mt-0.5" />
        <div className="grid gap-1.5">
          <Label htmlFor="terms">Email me about new projects</Label>
          <p className="text-xs text-muted-foreground">At most one email a month.</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="partial" checked="indeterminate" />
        <Label htmlFor="partial">Select all (2 of 5)</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="unchecked" />
        <Label htmlFor="unchecked">Unchecked</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="off" disabled defaultChecked />
        <Label htmlFor="off">Disabled</Label>
      </div>
    </div>
  )
}
