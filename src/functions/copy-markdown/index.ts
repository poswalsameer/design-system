import { SITE_URL } from "@/constants/site"
import { pageToMarkdown } from "@/helpers/dom-to-markdown"
import { copyWithFeedback } from "@/functions/clipboard"

/** Converts everything inside [data-md-root] to Markdown and copies it. */
export async function copyPageAsMarkdown(button: HTMLElement) {
  const root = document.querySelector("[data-md-root]")
  if (!root) return false

  const { pathname } = window.location
  const markdown = pageToMarkdown(root, {
    base: SITE_URL,
    url: `${SITE_URL}${pathname === "/" ? "" : pathname}`,
  })
  return copyWithFeedback(button, markdown)
}
