import { Input } from "@/components/components/input/(index)"
import { Label } from "@/components/components/label/(index)"

export default function InputDefault() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
      <p className="text-xs text-muted-foreground">We will only use this to reply.</p>
    </div>
  )
}
