import type { Metadata } from "next"

import { MotionPage } from "@/components/foundations/motion/(index)"

export const metadata: Metadata = { title: "Motion" }

export default function Page() {
  return <MotionPage />
}
