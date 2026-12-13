import type { ComponentDoc } from "@/types/docs"

export const SKELETON_DOC: ComponentDoc = {
  slug: "skeleton",
  name: "Skeleton",
  description: "A placeholder for content that is loading.",
  registry: "skeleton",
  files: ["skeleton/(index)/index.tsx"],
  demos: [{ name: "skeleton-default", title: "Loading list" }],
  guidelines: [
    "Match the shape and size of the content it replaces to avoid layout shift.",
    "Skeletons are hidden from assistive tech. Set `aria-busy` on the region instead.",
  ],
}
