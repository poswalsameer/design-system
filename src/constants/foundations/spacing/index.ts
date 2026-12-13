import type { ControlSize, RhythmRow, SpacingStep } from "@/types/foundations/spacing"

export const SPACING_STEPS: SpacingStep[] = [
  { step: "0.5", px: 2 },
  { step: "1", px: 4 },
  { step: "1.5", px: 6 },
  { step: "2", px: 8 },
  { step: "3", px: 12 },
  { step: "4", px: 16 },
  { step: "6", px: 24 },
  { step: "8", px: 32 },
  { step: "10", px: 40 },
  { step: "12", px: 48 },
  { step: "16", px: 64 },
]

export const LAYOUT_RHYTHM: RhythmRow[] = [
  {
    role: "Page column",
    value: "max-w-2xl (672px)",
    notes: "The ruled column, with 1px borders left and right",
  },
  { role: "Page gutter", value: "px-6 (24px)", notes: "Horizontal padding for every section" },
  {
    role: "Section padding",
    value: "py-6 (24px)",
    notes: "Vertical padding between ruled lines. Hero uses py-4",
  },
  { role: "Top offset", value: "pt-3 · sm:pt-10", notes: "Space above the first section" },
  {
    role: "Between entries",
    value: "gap-y-8 (32px)",
    notes: "Jobs, projects and other repeated blocks",
  },
  { role: "Heading → content", value: "gap-y-4 (16px)", notes: "Section title to its body" },
  { role: "Inside an entry", value: "gap-y-3 · sm:gap-y-2", notes: "Title row to bullets" },
  { role: "List items", value: "gap-y-1.5 (6px)", notes: "Bullet spacing" },
  { role: "Chips", value: "gap-2 (8px)", notes: "Badge and tag groups" },
  { role: "Icon row", value: "gap-x-4 (16px)", notes: "Social links, toolbars" },
]

export const CONTROL_SIZES: ControlSize[] = [
  {
    size: "sm",
    height: "h-8 (32px)",
    usedBy: "Small buttons, tab triggers, select items, icon buttons",
  },
  { size: "md", height: "h-9 (36px)", usedBy: "Default button, input, select trigger" },
  { size: "lg", height: "h-10 (40px)", usedBy: "Large buttons" },
  {
    size: "Icons",
    height: "size-4 · sm:size-5",
    usedBy: "16px in controls, 20px for standalone links",
  },
]
