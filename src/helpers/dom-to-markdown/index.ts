/**
 * Converts the rendered docs page into Markdown for AI agents.
 *
 * Hints on elements:
 *   data-md="..."      emit this Markdown verbatim instead of the subtree
 *   data-md-ignore     skip the subtree (live demos, decorative specimens)
 */

const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "SVG",
  "BUTTON",
  "NOSCRIPT",
  "TEMPLATE",
  "SUMMARY",
  "IMG",
])

type Ctx = { base: string }

const collapse = (s: string) => s.replace(/\s+/g, " ")

function absolute(href: string, base: string) {
  if (!href || href.startsWith("#")) return null
  try {
    return new URL(href, base).toString()
  } catch {
    return href
  }
}

function isBlock(el: Element) {
  const display = getComputedStyle(el).display
  if (display === "none") return null
  if (display === "contents") return false
  const parent = el.parentElement
  const parentDisplay = parent ? getComputedStyle(parent).display : ""
  // Flex and grid items are laid out as blocks, even when they're spans.
  if (/flex|grid/.test(parentDisplay)) return true
  return !display.startsWith("inline")
}

/** The element's children as a single line of Markdown. */
function inline(el: Element, ctx: Ctx) {
  const content = Array.from(el.childNodes)
    .map((c) => walk(c, ctx))
    .join("")
  return collapse(content).trim()
}

const tableLine = (cells: string[]) => `| ${cells.join(" | ")} |`

function table(el: HTMLTableElement, ctx: Ctx) {
  const rows = Array.from(el.rows).map((row) =>
    Array.from(row.cells).map((cell) => inline(cell, ctx).replace(/\|/g, "\\|"))
  )
  if (!rows.length) return ""
  // Drop columns that are empty in every row (e.g. visual swatches).
  const keep = rows[0].map((_, i) => rows.slice(1).some((r) => r[i]))
  const [head, ...body] = rows.map((r) => r.filter((_, i) => keep[i]))
  return `\n\n${[tableLine(head), tableLine(head.map(() => "---")), ...body.map(tableLine)].join("\n")}\n\n`
}

function codeBlock(el: Element) {
  const lang = el.getAttribute("data-lang") ?? ""
  const title = el.querySelector("figcaption, [data-code-title]")?.textContent?.trim()
  const code = (el.querySelector("pre")?.textContent ?? "").replace(/\n+$/, "")
  return `\n\n${title ? `\`${title}\`\n\n` : ""}\`\`\`${lang}\n${code}\n\`\`\`\n\n`
}

function list(el: Element, ctx: Ctx, ordered: boolean) {
  const items = Array.from(el.children)
    .filter((li) => li.tagName === "LI")
    .map((li, i) => `${ordered ? `${i + 1}.` : "-"} ${inline(li, ctx)}`)
  return `\n\n${items.join("\n")}\n\n`
}

function walk(node: Node, ctx: Ctx): string {
  if (node.nodeType === Node.TEXT_NODE) return collapse(node.textContent ?? "")
  if (node.nodeType !== Node.ELEMENT_NODE) return ""

  const el = node as Element
  if (el.hasAttribute("data-md-ignore") || SKIP_TAGS.has(el.tagName.toUpperCase())) return ""

  const override = el.getAttribute("data-md")
  if (override !== null) return `\n\n${override}\n\n`

  if (el.getAttribute("data-slot") === "code-block") return codeBlock(el)

  const block = el.tagName === "DETAILS" ? true : isBlock(el)
  if (block === null) return ""

  const children = () =>
    Array.from(el.childNodes)
      .map((c) => walk(c, ctx))
      .join("")

  switch (el.tagName) {
    case "H1":
    case "H2":
    case "H3":
    case "H4": {
      const level = Number(el.tagName[1])
      return `\n\n${"#".repeat(level)} ${collapse(el.textContent ?? "").trim()}\n\n`
    }
    case "P":
      return `\n\n${inline(el, ctx)}\n\n`
    case "UL":
      return list(el, ctx, false)
    case "OL":
      return list(el, ctx, true)
    case "TABLE":
      return table(el as HTMLTableElement, ctx)
    case "PRE":
      return `\n\n\`\`\`\n${(el.textContent ?? "").replace(/\n+$/, "")}\n\`\`\`\n\n`
    case "CODE":
      return `\`${collapse(el.textContent ?? "").trim()}\``
    case "STRONG":
    case "B":
      return `**${inline(el, ctx)}**`
    case "EM":
    case "I":
      return `*${inline(el, ctx)}*`
    case "BR":
      return "\n"
    case "HR":
      return "\n\n---\n\n"
    case "A": {
      const text = inline(el, ctx)
      const href = absolute(el.getAttribute("href") ?? "", ctx.base)
      return text && href ? `[${text}](${href})` : text
    }
  }

  const content = children()
  return block ? `\n${content}\n` : content
}

export function pageToMarkdown(root: Element, { base, url }: { base: string; url: string }) {
  const raw = walk(root, { base })
  const md = raw
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/g, "").replace(/^ (?=\S)/, ""))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()

  // Put the canonical URL right under the title.
  const [first, ...rest] = md.split("\n")
  return first.startsWith("# ")
    ? `${first}\n\nSource: ${url}\n${rest.join("\n")}\n`
    : `Source: ${url}\n\n${md}\n`
}
