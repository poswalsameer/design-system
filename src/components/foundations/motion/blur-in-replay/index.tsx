"use client"

import { RotateCcwIcon } from "lucide-react"

import { cn } from "@/helpers/cn"
import { Button } from "@/components/components/button/(index)"
import { BLUR_IN_LINES } from "@/constants/foundations/motion"
import { replayAnimations } from "@/functions/animation"

export function BlurInReplay() {
  return (
    <div className="flex flex-col items-start gap-4">
      <div data-replay-target className="flex flex-col gap-2">
        {BLUR_IN_LINES.map((line, i) => (
          <span
            key={line}
            className={cn(
              "animate-blur-in",
              i === 0
                ? "text-2xl font-medium tracking-tight text-foreground"
                : "text-sm text-foreground-secondary"
            )}
            style={{ animationDelay: `calc(var(--motion-stagger) * ${i * 2})` }}
          >
            {line}
          </span>
        ))}
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={(event) => {
          const target = event.currentTarget.parentElement?.querySelector("[data-replay-target]")
          if (target) replayAnimations(target)
        }}
      >
        <RotateCcwIcon /> Replay
      </Button>
    </div>
  )
}
