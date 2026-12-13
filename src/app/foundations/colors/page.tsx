import type { Metadata } from "next"

import { ColorsPage } from "@/components/foundations/colors/(index)"

export const metadata: Metadata = { title: "Colors" }

export default function Page() {
  return <ColorsPage />
}
