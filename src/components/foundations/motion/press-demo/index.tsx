import { RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/components/button/(index)"

export function PressDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="outline">Press me (0.97)</Button>
      <Button variant="outline" size="icon" aria-label="Icon button">
        <RotateCcwIcon />
      </Button>
      <span className="text-xs text-muted-foreground">Hold the mouse down to feel the scale.</span>
    </div>
  )
}
