"use client"

import * as React from "react"
import { Toaster as Sonner, toast, type ToasterProps } from "sonner"
import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  LoaderIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react"

import { cn } from "@/helpers/cn"

/** Mount once near the root. Fire toasts anywhere with `toast()`. */
function Toaster({ toastOptions, ...props }: ToasterProps) {
  return (
    <Sonner
      position="bottom-right"
      gap={8}
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <CircleAlertIcon className="size-4" />,
        loading: <LoaderIcon className="size-4 animate-spin" />,
        close: <XIcon className="size-3.5" />,
      }}
      toastOptions={{
        unstyled: true,
        ...toastOptions,
        classNames: {
          toast: cn(
            "group/toast flex w-(--width) items-start gap-3 border border-border bg-popover p-4 text-sm text-popover-foreground shadow-popover",
            "font-sans"
          ),
          content: "flex min-w-0 flex-1 flex-col gap-0.5",
          title: "leading-5 font-medium text-foreground",
          description: "leading-5 text-muted-foreground",
          icon: "mt-0.5 flex size-4 shrink-0 items-center justify-center text-foreground",
          success: "[&_[data-icon]]:text-success",
          info: "[&_[data-icon]]:text-info",
          warning: "[&_[data-icon]]:text-warning",
          error: "[&_[data-icon]]:text-danger",
          actionButton:
            "inline-flex h-7 shrink-0 cursor-pointer items-center bg-primary px-2.5 text-xs font-medium text-primary-foreground transition-press hover:bg-primary-hover active:scale-(--press-scale)",
          cancelButton:
            "inline-flex h-7 shrink-0 cursor-pointer items-center bg-surface px-2.5 text-xs font-medium text-foreground transition-press hover:bg-surface-hover active:scale-(--press-scale)",
          closeButton:
            "absolute -top-2 -left-2 flex size-5 cursor-pointer items-center justify-center border border-border bg-popover text-muted-foreground transition-press hover:text-foreground active:scale-(--press-scale-icon)",
          ...toastOptions?.classNames,
        },
      }}
      style={
        {
          "--width": "356px",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster, toast }
