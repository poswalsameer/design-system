import { Label } from "@/components/components/label/(index)"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/components/select/(index)"

export default function SelectDefault() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="framework">Framework</Label>
      <Select defaultValue="next">
        <SelectTrigger id="framework">
          <SelectValue placeholder="Pick a framework" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Web</SelectLabel>
            <SelectItem value="next">Next.js</SelectItem>
            <SelectItem value="remix">React Router</SelectItem>
            <SelectItem value="astro">Astro</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Backend</SelectLabel>
            <SelectItem value="express">Express</SelectItem>
            <SelectItem value="fastapi">FastAPI</SelectItem>
            <SelectItem value="go" disabled>
              Go (soon)
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
