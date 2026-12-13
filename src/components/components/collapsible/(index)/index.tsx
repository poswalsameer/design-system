"use client"

import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "radix-ui"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/helpers/cn"

/** Holds the open state (Radix), so there are no hooks in our code. */
function Collapsible({
  className,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Root>) {
  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      className={cn("group/collapsible", className)}
      {...props}
    />
  )
}

/**
 * The toggle. Unstyled on purpose: a code header, an FAQ question and a
 * "Show more" link all look different. Wide triggers should darken on press
 * (`active:bg-surface`), not scale.
 */
function CollapsibleTrigger({
  className,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Trigger>) {
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      className={cn("group/collapsible-trigger cursor-pointer", className)}
      {...props}
    />
  )
}

/**
 * The animated region: opens over 240ms with ease-in-out, closes over 180ms with
 * ease-out (height and fade); under reduced motion it snaps open with a fade.
 *
 * Closed content stays mounted but collapsed and `visibility: hidden`, so it is
 * out of the tab order while page-to-Markdown and search engines still see it.
 */
function CollapsibleContent({
  className,
  ...props
}: Omit<React.ComponentProps<typeof CollapsiblePrimitive.Content>, "forceMount">) {
  return (
    <CollapsiblePrimitive.Content
      forceMount
      data-slot="collapsible-content"
      className={cn(
        "overflow-hidden",
        "data-[state=closed]:invisible data-[state=closed]:h-0",
        "data-[state=open]:animate-sp-collapsible-down data-[state=closed]:animate-sp-collapsible-up",
        "motion-reduce:data-[state=open]:animate-fade-in motion-reduce:data-[state=closed]:animate-none",
        className
      )}
      {...props}
    />
  )
}

/**
 * The standard arrow: points down when closed and rotates 180° when open. It reads
 * its own trigger's state, so a nested collapsible never rotates the wrong arrow.
 * Place it inside a CollapsibleTrigger.
 */
function CollapsibleChevron({ className, ...props }: React.ComponentProps<typeof ChevronDownIcon>) {
  return (
    <ChevronDownIcon
      aria-hidden
      data-slot="collapsible-chevron"
      className={cn(
        "size-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-in-out",
        "group-data-[state=open]/collapsible-trigger:rotate-180 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

export { Collapsible, CollapsibleChevron, CollapsibleContent, CollapsibleTrigger }
