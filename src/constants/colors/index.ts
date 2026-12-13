import type { BackgroundThemeRow, ColorTokenGroup } from "@/types/colors"

export const BACKGROUND_THEME_ROWS: BackgroundThemeRow[] = [
  { name: "Default", attribute: "zinc (or none)", background: "#18181b", mode: "Dark" },
  { name: "Olive Dark", attribute: "olive", background: "#1d1d16", mode: "Dark" },
  { name: "Black", attribute: "black", background: "#000000", mode: "Dark" },
  { name: "Warm Dark", attribute: "warm", background: "#131010", mode: "Dark" },
  { name: "White", attribute: "white", background: "#ffffff", mode: "Light" },
]

export const COLOR_TOKEN_GROUPS: ColorTokenGroup[] = [
  {
    title: "Text",
    id: "text",
    description:
      "Four levels: white headings, zinc-300 body, zinc-400 meta and zinc-500 markers.",
    tokens: [
      { name: "--foreground", tw: "text-foreground", dark: "#ffffff", light: "#000000", use: "Headings, names, primary text, icons", kind: "text" },
      { name: "--foreground-secondary", tw: "text-foreground-secondary", dark: "#d4d4d8", light: "#3f3f46", use: "Body copy, descriptions, list items", kind: "text" },
      { name: "--muted-foreground", tw: "text-muted-foreground", dark: "#a1a1aa", light: "#52525b", use: "Dates, metadata, inactive tabs, “at Company”", kind: "text" },
      { name: "--subtle-foreground", tw: "text-subtle-foreground", dark: "#71717a", light: "#71717a", use: "List markers, placeholders, eyebrows", kind: "text" },
    ],
  },
  {
    title: "Surfaces",
    id: "surfaces",
    description:
      "Fills are translucent zinc, so they tint correctly on every background theme. There are no opaque card colors.",
    tokens: [
      { name: "--background", tw: "bg-background", dark: "#18181b", light: "#ffffff", use: "Page background (themeable)" },
      { name: "--surface", tw: "bg-surface", dark: "zinc-400 / 15%", light: "black / 6%", use: "Badges, secondary buttons, hover fills" },
      { name: "--surface-subtle", tw: "bg-surface-subtle", dark: "zinc-400 / 6%", light: "black / 3%", use: "Quiet hover on rows, grid cells, nav items" },
      { name: "--surface-hover", tw: "bg-surface-hover", dark: "zinc-400 / 22%", light: "black / 10%", use: "Hover on surface elements" },
      { name: "--surface-active", tw: "bg-surface-active", dark: "zinc-400 / 30%", light: "black / 14%", use: "Pressed and selected fills" },
      { name: "--popover", tw: "bg-popover", dark: "#18181b", light: "#ffffff", use: "Tooltips, menus, dialogs, toasts" },
      { name: "--skeleton", tw: "bg-skeleton", dark: "#27272a", light: "#f4f4f5", use: "Loading placeholders" },
      { name: "--code-surface", tw: "bg-code-surface", dark: "black / 20%", light: "#fafafa", use: "Code blocks" },
      { name: "--overlay", tw: "bg-overlay", dark: "black / 60%", light: "zinc-950 / 35%", use: "Dialog backdrop" },
    ],
  },
  {
    title: "Borders",
    id: "borders",
    description: "The ruled lines are the brand's main structure. One width (1px), three strengths.",
    tokens: [
      { name: "--border", tw: "border-border", dark: "#3f3f46", light: "#e4e4e7", use: "Section rules, cards, popovers", kind: "border" },
      { name: "--border-subtle", tw: "border-border-subtle", dark: "#27272a", light: "#f4f4f5", use: "Image frames, table rows", kind: "border" },
      { name: "--border-strong", tw: "border-border-strong", dark: "#52525b", light: "#d4d4d8", use: "Hovered controls, checkbox outline", kind: "border" },
      { name: "--input", tw: "border-input", dark: "#3f3f46", light: "#d4d4d8", use: "Input, select trigger", kind: "border" },
      { name: "--scrollbar-thumb", tw: "bg-scrollbar-thumb", dark: "#3f3f46", light: "#d4d4d8", use: "Scrollbar thumb (native and ScrollArea)" },
      { name: "--scrollbar-thumb-hover", tw: "bg-scrollbar-thumb-hover", dark: "#52525b", light: "#a1a1aa", use: "Hovered or dragged scrollbar thumb" },
      { name: "--ring", tw: "outline-ring", dark: "#71717a", light: "#71717a", use: "Keyboard focus ring and focused input border", kind: "border" },
    ],
  },
  {
    title: "Primary",
    id: "primary",
    description: "There is no brand hue. The primary action is the inverse of the page: white on dark, black on white.",
    tokens: [
      { name: "--primary", tw: "bg-primary", dark: "#fafafa", light: "#18181b", use: "Primary button, checked controls, solid badge" },
      { name: "--primary-foreground", tw: "text-primary-foreground", dark: "#18181b", light: "#ffffff", use: "Text on primary", kind: "text" },
      { name: "--primary-hover", tw: "bg-primary-hover", dark: "#e4e4e7", light: "#3f3f46", use: "Primary hover" },
      { name: "--selection", tw: "bg-selection", dark: "#d4d4d8", light: "#d4d4d8", use: "Text selection (with zinc-900 text)" },
    ],
  },
  {
    title: "Status",
    id: "status",
    description:
      "Reserved for state, never decoration. Content sites rarely need them; products do. Each comes with a 10% surface and a 30% border.",
    tokens: [
      { name: "--success", tw: "text-success", dark: "#4ade80", light: "#16a34a", use: "Live, saved, passed", kind: "text" },
      { name: "--warning", tw: "text-warning", dark: "#fbbf24", light: "#d97706", use: "Degraded, approaching a limit", kind: "text" },
      { name: "--danger", tw: "text-danger", dark: "#f87171", light: "#dc2626", use: "Errors, invalid fields", kind: "text" },
      { name: "--info", tw: "text-info", dark: "#60a5fa", light: "#2563eb", use: "Neutral notices, beta", kind: "text" },
      { name: "--danger-solid", tw: "bg-danger-solid", dark: "#dc2626", light: "#dc2626", use: "Destructive button fill" },
    ],
  },
]
