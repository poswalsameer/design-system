export type PropRow = {
  prop: string
  values: string
  default?: string
}

export type DemoEntry = {
  /** Folder name in src/components/<slug>/demos */
  name: string
  title: string
  description?: string
}

export type ComponentDoc = {
  /** URL segment and folder name in src/components */
  slug: string
  name: string
  description: string
  /** Registry item name: https://design.sameerposwal.in/r/<registry>.json */
  registry: string
  /** Source files shown on the page, relative to src/components */
  files: string[]
  demos: DemoEntry[]
  guidelines: string[]
  props?: PropRow[]
}
