import type { ComponentDoc } from "@/types/docs"

export const TOAST_DOC: ComponentDoc = {
  slug: "toast",
  name: "Toast",
  description: "Brief, non-blocking feedback after an action. Built on Sonner.",
  registry: "toast",
  files: ["toast/(index)/index.tsx"],
  demos: [{ name: "toast-default", title: "Types" }],
  guidelines: [
    "Mount `<Toaster />` once in your root layout, then call `toast()` from anywhere.",
    "Toasts are for confirmation (\"Saved\"), not for errors that need action. Use an Alert for those.",
    "Add an action for undo-able operations.",
  ],
}
