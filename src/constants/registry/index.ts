import type { PackageRunner } from "@/types/registry"

/** Shown as tabs above every install command. The first one is the default. */
export const PACKAGE_RUNNERS: PackageRunner[] = [
  { id: "pnpm", label: "pnpm", command: "pnpm dlx" },
  { id: "npm", label: "npm", command: "npx" },
]
