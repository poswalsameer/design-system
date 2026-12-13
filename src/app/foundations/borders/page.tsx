import type { Metadata } from "next"

import { BordersPage } from "@/components/foundations/borders/(index)"

export const metadata: Metadata = { title: "Borders & radius" }

export default function Page() {
  return <BordersPage />
}
