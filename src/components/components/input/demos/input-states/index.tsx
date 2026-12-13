import { Input } from "@/components/components/input/(index)"
import { Label } from "@/components/components/label/(index)"

export default function InputStates() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="username">Username</Label>
        <Input id="username" defaultValue="sam" aria-invalid aria-describedby="username-error" />
        <p id="username-error" className="text-xs text-danger">
          Username must be at least 4 characters.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="disabled">Workspace</Label>
        <Input id="disabled" value="referrush" disabled readOnly />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="file">Avatar</Label>
        <Input id="file" type="file" className="pt-1.5" />
      </div>
    </div>
  )
}
