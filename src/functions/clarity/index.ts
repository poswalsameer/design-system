import Clarity from "@microsoft/clarity"

let started = false

/**
 * Starts Microsoft Clarity once per page load, in production only, when
 * NEXT_PUBLIC_CLARITY_PROJECT_ID is set. Safe to call more than once.
 */
export function initClarity() {
  const projectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID
  if (started || process.env.NODE_ENV !== "production" || !projectId) return
  started = true
  Clarity.init(projectId)
}
