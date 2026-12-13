"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/helpers/cn"
import { NAV_GROUPS } from "@/constants/navigation"

/** The grouped page links, shared by the sidebar and the mobile menu. */
export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const activePath = usePathname()

  return (
    <nav className="flex flex-col gap-6">
      {NAV_GROUPS.map((group) => (
        <div key={group.title} className="flex flex-col gap-1">
          <div className="px-3 pb-1 text-xs text-subtle-foreground">{group.title}</div>
          {group.items.map((item) => {
            const active = activePath === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "px-3 py-1 text-sm transition-colors duration-150",
                  "outline-none focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring",
                  active
                    ? "text-foreground underline underline-offset-2"
                    : "text-muted-foreground hover:text-foreground-secondary"
                )}
              >
                {item.title}
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )
}
