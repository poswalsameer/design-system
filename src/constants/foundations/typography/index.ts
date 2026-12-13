import type { FontWeight, TypeScaleRow } from "@/types/foundations/typography"

export const TYPE_SCALE: TypeScaleRow[] = [
  {
    name: "Display",
    tw: "text-2xl font-medium tracking-tight",
    spec: "24 / 32 · 500 · −0.025em",
    use: "Page title, hero name",
    sample: "Hi, I'm Sameer",
  },
  {
    name: "Title",
    tw: "text-xl font-medium",
    spec: "20 / 28 · 500",
    use: "Section headings (Skills, Education)",
    sample: "Skills",
  },
  {
    name: "Heading",
    tw: "text-base font-medium",
    spec: "16 / 24 · 500",
    use: "Item titles, card and dialog titles",
    sample: "Founding Engineer",
  },
  {
    name: "Body large",
    tw: "text-base",
    spec: "16 / 24 · 400",
    use: "Intro paragraph on desktop",
    sample: "Passionate engineer from India.",
  },
  {
    name: "Body",
    tw: "text-sm",
    spec: "14 / 20 · 400",
    use: "Default UI and body text",
    sample: "Loves to work with web and games.",
  },
  {
    name: "Body relaxed",
    tw: "text-sm leading-relaxed",
    spec: "14 / 22.75 · 400",
    use: "Bullet lists and long-form",
    sample: "Built the transactional email infra end-to-end.",
  },
  {
    name: "Caption",
    tw: "text-xs",
    spec: "12 / 16 · 400",
    use: "Dates, hints, tech stacks",
    sample: "Jan 2025 – Present",
  },
  {
    name: "Micro",
    tw: "text-[10px] font-medium",
    spec: "10 / 14 · 500",
    use: "Dense stat labels only",
    sample: "RAPID · BLITZ · BULLET",
  },
]

export const SANS_WEIGHTS: FontWeight[] = [
  { label: "Regular 400", className: "font-normal" },
  { label: "Medium 500", className: "font-medium" },
  { label: "Semibold 600", className: "font-semibold" },
  { label: "Bold 700", className: "font-bold" },
  { label: "Extrabold 800", className: "font-extrabold" },
]
