"use client"

import { MenuIcon, XIcon } from "lucide-react"

import type { NavGroup } from "@/types/navigation"
import { NavLinks } from "@/components/common/nav-links"
import { ScrollArea } from "@/components/components/scroll-area/(index)"

const MENU_ID = "mobile-nav"

/**
 * Full-screen menu below the header, built on the native popover attribute:
 * the browser handles open/close, Escape and click-outside, so there is no
 * React state. The body stops scrolling while it's open (see the layout).
 */
export function MobileNav({ groups }: { groups: NavGroup[] }) {
  return (
    <div className="md:hidden">
      <button
        type="button"
        popoverTarget={MENU_ID}
        aria-label="Menu"
        className="-mr-2 inline-flex size-9 cursor-pointer items-center justify-center text-muted-foreground transition-press hover:text-foreground active:scale-(--press-scale-icon)"
      >
        <MenuIcon className="size-[18px] [body:has(#mobile-nav:popover-open)_&]:hidden" />
        <XIcon className="hidden size-[18px] [body:has(#mobile-nav:popover-open)_&]:block" />
      </button>
      <div
        id={MENU_ID}
        popover="auto"
        className="inset-x-0 top-14 bottom-0 m-0 h-auto max-h-none w-full max-w-none animate-fade-in border-0 border-t border-border bg-background p-0 text-foreground"
      >
        <ScrollArea className="h-full">
          <div className="px-3 py-6">
            <NavLinks
              groups={groups}
              onNavigate={() => document.getElementById(MENU_ID)?.hidePopover()}
            />
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
