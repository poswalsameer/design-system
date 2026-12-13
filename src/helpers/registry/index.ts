import type { PackageRunnerId } from "@/types/registry"
import { SITE_URL } from "@/constants/site"
import { PACKAGE_RUNNERS } from "@/constants/registry"

export function registryUrl(name: string) {
  return `${SITE_URL}/r/${name}.json`
}

export function installCommand(name: string, runner: PackageRunnerId = "pnpm") {
  const { command } = PACKAGE_RUNNERS.find((r) => r.id === runner) ?? PACKAGE_RUNNERS[0]
  return `${command} shadcn@latest add ${registryUrl(name)}`
}
