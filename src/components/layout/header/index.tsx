import Link from "next/link"

import { NAV_GROUPS } from "@/constants/navigation"
import { MobileNav } from "@/components/layout/mobile-nav"

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background px-6">
      <Link href="/" className="flex items-baseline gap-2 outline-none focus-visible:underline">
        <span className="text-base font-medium tracking-tight text-foreground">Sameer Poswal</span>
        <span className="text-sm text-muted-foreground">/ design</span>
      </Link>
      <div className="flex items-center gap-4">
        <a
          href="https://sameerposwal.in"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden text-sm text-muted-foreground underline underline-offset-2 transition-colors hover:text-foreground sm:inline"
        >
          sameerposwal.in
        </a>
        <MobileNav groups={NAV_GROUPS} />
      </div>
    </header>
  )
}
