import type { NavGroup, NavItem } from "@/types/navigation"
import { COMPONENT_DOCS } from "@/constants/components/(index)"

export const FOUNDATION_LINKS: NavItem[] = [
  { title: "Colors", href: "/foundations/colors" },
  { title: "Typography", href: "/foundations/typography" },
  { title: "Spacing & layout", href: "/foundations/spacing" },
  { title: "Borders & radius", href: "/foundations/borders" },
  { title: "Motion", href: "/foundations/motion" },
]

export const NAV_GROUPS: NavGroup[] = [
  { title: "Getting started", items: [{ title: "Overview", href: "/" }] },
  { title: "Foundations", items: FOUNDATION_LINKS },
  {
    title: "Components",
    items: COMPONENT_DOCS.map((doc) => ({ title: doc.name, href: `/components/${doc.slug}` })),
  },
]
