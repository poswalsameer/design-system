import { Checkbox } from "@/components/components/checkbox/(index)"
import { Input } from "@/components/components/input/(index)"
import { Label } from "@/components/components/label/(index)"

export default function LabelDefault() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="project">Project name</Label>
        <Input id="project" placeholder="design-system" />
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="public" />
        <Label htmlFor="public">Make repository public</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="locked" disabled />
        <Label htmlFor="locked">Locked option</Label>
      </div>
    </div>
  )
}
