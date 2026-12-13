import { readFileSync } from "node:fs"
import path from "node:path"

const COMPONENTS_DIR = path.join(process.cwd(), "src", "components")

/** Source of a demo: src/components/<slug>/demos/<demo>/index.tsx */
export function readDemoSource(slug: string, demo: string) {
  return readFileSync(path.join(COMPONENTS_DIR, slug, "demos", demo, "index.tsx"), "utf8")
}

/** Source of a component file, relative to src/components. */
export function readComponentSource(file: string) {
  return readFileSync(path.join(COMPONENTS_DIR, file), "utf8")
}
