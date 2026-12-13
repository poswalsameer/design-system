"use client"

import { initClarity } from "@/functions/clarity"

/**
 * Microsoft Clarity (session recordings and heatmaps). Renders nothing visible;
 * the ref callback runs once the layout mounts in the browser, so no hooks are needed.
 */
export function ClarityAnalytics() {
  return (
    <span
      hidden
      ref={(node) => {
        if (node) initClarity()
      }}
    />
  )
}
