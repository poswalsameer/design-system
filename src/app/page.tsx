import { cacheLife } from "next/cache"

import { OverviewPage } from "@/components/getting-started/overview/(index)"

export default async function Page() {
  "use cache"
  cacheLife("max")

  return <OverviewPage />
}
