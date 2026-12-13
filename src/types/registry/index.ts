export type PackageRunnerId = "pnpm" | "npm"

export type PackageRunner = {
  id: PackageRunnerId
  /** Tab label */
  label: string
  /** Runs a package without installing it */
  command: string
}
