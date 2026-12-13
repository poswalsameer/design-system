"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "radix-ui"

import { cn } from "@/helpers/cn"

function TooltipProvider({
  delayDuration = 300,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

/**
 * Mount one <TooltipProvider> at the app root. Sharing a provider is what lets
 * neighbouring tooltips open instantly (no delay, no animation) once the first
 * one is showing.
 */
function Tooltip(props: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger(props: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-fit max-w-xs border border-border bg-popover px-2 py-1 text-sm text-balance text-popover-foreground",
          "origin-(--radix-tooltip-content-transform-origin) animate-tooltip-in data-[state=instant-open]:animate-none data-[state=closed]:animate-tooltip-out",
          "data-[side=bottom]:[--pop-y:-3px] data-[side=top]:[--pop-y:3px] data-[side=left]:[--pop-y:0px] data-[side=right]:[--pop-y:0px]",
          className
        )}
        {...props}
      >
        {children}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
