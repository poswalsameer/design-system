import { SITE_URL } from "@/constants/site"

export function registryUrl(name: string) {
  return `${SITE_URL}/r/${name}.json`
}

export function installCommand(name: string) {
  return `npx shadcn@latest add ${registryUrl(name)}`
}
