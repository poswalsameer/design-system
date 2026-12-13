import * as React from "react"
import { Slot } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/helpers/cn"

const buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap text-sm font-medium select-none",
    "transition-[color,background-color,border-color,text-decoration-color,scale] duration-150 ease-out active:scale-(--press-scale) active:duration-(--motion-duration-press)",
    "outline-none focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
        secondary: "bg-surface text-foreground hover:bg-surface-hover",
        outline:
          "border border-border bg-transparent text-foreground hover:border-border-strong hover:bg-surface-subtle",
        ghost: "text-muted-foreground hover:bg-surface-subtle hover:text-foreground",
        destructive:
          "bg-danger-solid text-danger-solid-foreground hover:bg-danger-solid/90",
        link: "text-foreground underline decoration-subtle-foreground underline-offset-2 hover:decoration-foreground",
      },
      size: {
        sm: "h-8 px-3 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        md: "h-9 px-4",
        lg: "h-10 px-6",
        icon: "size-9 active:scale-(--press-scale-icon)",
        "icon-sm": "size-8 active:scale-(--press-scale-icon)",
      },
    },
    compoundVariants: [
      { variant: "link", class: "h-auto px-0 active:scale-100" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? "primary"}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
