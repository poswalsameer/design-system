import { readFileSync } from "node:fs"
import path from "node:path"

/** The Components section: src/components/components/<name>/... */
const COMPONENTS_DIR = path.join(process.cwd(), "src", "components", "components")

/**
 * In this repo components live under the Components section folder, but installs
 * land at components/<name>/(index). Shown code uses the installed path, so what
 * people copy matches what the CLI gave them.
 */
function toInstalledPaths(source: string) {
  return source.replaceAll("@/components/components/", "@/components/")
}

/** Source of a demo: src/components/components/<slug>/demos/<demo>/index.tsx */
export function readDemoSource(slug: string, demo: string) {
  const file = path.join(COMPONENTS_DIR, slug, "demos", demo, "index.tsx")
  return toInstalledPaths(readFileSync(file, "utf8"))
}

/** Source of a component file, relative to the Components section folder. */
export function readComponentSource(file: string) {
  return toInstalledPaths(readFileSync(path.join(COMPONENTS_DIR, file), "utf8"))
}
