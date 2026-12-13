"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/helpers/cn"

function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    />
  )
}

/**
 * `underline` is the signature tab style: quiet text, the active tab is
 * underlined. `segmented` boxes the triggers for denser app UI.
 */
function TabsList({
  className,
  variant = "underline",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & {
  variant?: "underline" | "segmented"
}) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(
        "group/tabs-list inline-flex w-fit items-center",
        "data-[variant=underline]:gap-1 data-[variant=underline]:sm:gap-3",
        "data-[variant=segmented]:h-9 data-[variant=segmented]:gap-0.5 data-[variant=segmented]:border data-[variant=segmented]:border-border data-[variant=segmented]:p-0.5",
        className
      )}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 px-3 text-sm font-medium whitespace-nowrap text-muted-foreground",
        "transition-[color,background-color,scale] duration-150 ease-out active:scale-(--press-scale-icon) active:duration-(--motion-duration-press)",
        "outline-none focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ring",
        "hover:text-foreground-secondary data-[state=active]:text-foreground",
        "disabled:pointer-events-none disabled:opacity-50",
        "group-data-[variant=underline]/tabs-list:h-8 group-data-[variant=underline]/tabs-list:underline-offset-2 group-data-[variant=underline]/tabs-list:data-[state=active]:underline",
        "group-data-[variant=segmented]/tabs-list:h-full group-data-[variant=segmented]/tabs-list:data-[state=active]:bg-surface",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      style={{ WebkitTapHighlightColor: "transparent" }}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(
        "outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring",
        "data-[state=active]:animate-content-in",
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsContent, TabsList, TabsTrigger }
