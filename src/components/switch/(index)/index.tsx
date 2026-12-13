"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/helpers/cn"

function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer group inline-flex h-5 w-9 shrink-0 cursor-pointer items-center border border-border-strong bg-surface p-0.5",
        "transition-[background-color,border-color]",
        "outline-none focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ring",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-3.5 bg-muted-foreground",
          // The thumb moves across the track, so it eases in and out; color eases; the press squeeze uses ease-out.
          "[transition:translate_var(--motion-duration-move)_var(--motion-ease-in-out),background-color_var(--motion-duration-fast)_ease,scale_var(--motion-duration-press)_var(--motion-ease-out)]",
          "group-active:scale-(--press-scale-icon)",
          "data-[state=checked]:translate-x-4 data-[state=checked]:bg-primary-foreground"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
