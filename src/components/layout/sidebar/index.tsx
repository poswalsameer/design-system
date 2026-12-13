import { NAV_GROUPS } from "@/constants/navigation"
import { NavLinks } from "@/components/common/nav-links"
import { ScrollArea } from "@/components/components/scroll-area/(index)"

export function Sidebar() {
  return (
    <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-56 shrink-0 border-r border-border md:block">
      <ScrollArea className="h-full">
        <div className="px-3 py-8">
          <NavLinks groups={NAV_GROUPS} />
        </div>
      </ScrollArea>
    </aside>
  )
}
