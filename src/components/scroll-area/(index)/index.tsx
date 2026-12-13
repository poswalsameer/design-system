"use client"

import * as React from "react"
import { ScrollArea as ScrollAreaPrimitive } from "radix-ui"

import { cn } from "@/helpers/cn"

/**
 * A scroll container with a thin, square thumb that fades in while hovering
 * or scrolling. Native scrolling is untouched (wheel, touch, keyboard).
 */
function ScrollArea({
  className,
  children,
  type = "hover",
  scrollHideDelay = 600,
  orientation = "vertical",
  viewportClassName,
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Root> & {
  /** Which scrollbars to render. */
  orientation?: "vertical" | "horizontal" | "both"
  viewportClassName?: string
}) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      type={type}
      scrollHideDelay={scrollHideDelay}
      className={cn("relative overflow-hidden", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className={cn(
          "size-full outline-none",
          "focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring",
          viewportClassName
        )}
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      {orientation !== "horizontal" && <ScrollBar orientation="vertical" />}
      {orientation !== "vertical" && <ScrollBar orientation="horizontal" />}
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Scrollbar>) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      forceMount
      className={cn(
        "flex touch-none p-0.5 select-none",
        "group/scrollbar transition-opacity duration-150 ease-out",
        "data-[state=hidden]:pointer-events-none data-[state=hidden]:opacity-0",
        orientation === "vertical" && "h-full w-2.5",
        orientation === "horizontal" && "h-2.5 flex-col",
        className
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className={cn(
          "relative flex-1 bg-scrollbar-thumb",
          // Grows 4px -> 6px under the pointer with `scale` (Radix owns `transform` for position),
          // so the size change never triggers layout.
          "[transition:scale_150ms_var(--motion-ease-out),background-color_150ms_ease] motion-reduce:[transition:background-color_150ms_ease]",
          orientation === "vertical" &&
            "origin-right scale-x-[0.667] group-hover/scrollbar:scale-x-100",
          orientation === "horizontal" &&
            "origin-bottom scale-y-[0.667] group-hover/scrollbar:scale-y-100",
          "hover:bg-scrollbar-thumb-hover active:bg-scrollbar-thumb-hover",
          // Larger invisible hit area for touch and imprecise pointers
          "before:absolute before:top-1/2 before:left-1/2 before:size-full before:min-h-11 before:min-w-11 before:-translate-1/2"
        )}
      />
    </ScrollAreaPrimitive.Scrollbar>
  )
}

export { ScrollArea, ScrollBar }
