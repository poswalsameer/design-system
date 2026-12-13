import * as React from "react"
import {
  createCssVariablesTheme,
  createHighlighterCoreSync,
  type HighlighterCore,
} from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"
import bash from "shiki/langs/bash.mjs"
import css from "shiki/langs/css.mjs"
import htmlLang from "shiki/langs/html.mjs"
import javascript from "shiki/langs/javascript.mjs"
import json from "shiki/langs/json.mjs"
import jsx from "shiki/langs/jsx.mjs"
import markdown from "shiki/langs/markdown.mjs"
import tsx from "shiki/langs/tsx.mjs"
import typescript from "shiki/langs/typescript.mjs"

import { cn } from "@/helpers/cn"
import { CodeBlockCopyButton } from "../copy-button"
import {
  Collapsible,
  CollapsibleChevron,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../collapsible/(index)"

/** Colors come from the --code-* tokens, so highlighting follows the active theme. */
const theme = createCssVariablesTheme({
  name: "sp-css-variables",
  variablePrefix: "--code-",
  variableDefaults: {},
  fontStyle: true,
})

/** Languages that highlight. Anything else renders as plain text; add a grammar here to support it. */
type CodeBlockLang =
  | "tsx"
  | "typescript"
  | "ts"
  | "javascript"
  | "js"
  | "jsx"
  | "json"
  | "css"
  | "html"
  | "bash"
  | "sh"
  | "shell"
  | "markdown"
  | "md"
  | "text"

let highlighter: HighlighterCore | undefined

/**
 * Synchronous Shiki (JavaScript regex engine, grammars bundled up front), so CodeBlock
 * is a plain component: no async, no "use cache" or <Suspense> needed, works with or
 * without Next.js Cache Components. Created once, on first use.
 */
function getHighlighter() {
  highlighter ??= createHighlighterCoreSync({
    themes: [theme],
    langs: [tsx, typescript, javascript, jsx, json, css, htmlLang, bash, markdown],
    engine: createJavaScriptRegexEngine(),
  })
  return highlighter
}

/**
 * Shiki's tokenizer reads `Date.now()` only to time itself. Under Cache Components,
 * Next.js treats a clock read during prerender as request data and fails the build,
 * so for this synchronous call the clock points at `performance` (Next's advice for
 * timing). The output never depends on it, and the original is restored right after.
 */
function withMonotonicClock<T>(fn: () => T): T {
  const now = Date.now
  Date.now = () => performance.timeOrigin + performance.now()
  try {
    return fn()
  } finally {
    Date.now = now
  }
}

function highlightCode(code: string, lang: CodeBlockLang = "tsx") {
  const hl = getHighlighter()
  const known = lang !== "text" && hl.getLoadedLanguages().includes(lang)
  return withMonotonicClock(() =>
    hl.codeToHtml(code, {
      lang: known ? lang : "text",
      theme: theme.name ?? "sp-css-variables",
    })
  )
}

type CodeBlockProps = {
  code: string
  lang?: CodeBlockLang
  /** Shown in the header bar. Falls back to the language name. */
  title?: string
  showLineNumbers?: boolean
  copyable?: boolean
  /** Header becomes a toggle; the body opens to at most 480px and scrolls inside. */
  collapsible?: boolean
  /** Only with `collapsible`. */
  defaultOpen?: boolean
  className?: string
}

/** Highlights at render time (on the server in RSC), with no client-side Shiki. */
function CodeBlock({
  code,
  lang = "tsx",
  title,
  showLineNumbers = false,
  copyable = true,
  collapsible = false,
  defaultOpen = false,
  className,
}: CodeBlockProps) {
  const highlighted = highlightCode(code.trimEnd(), lang)

  if (collapsible) {
    return (
      <figure
        data-slot="code-block"
        data-lang={lang}
        data-line-numbers={showLineNumbers || undefined}
        className={cn(
          "group/code relative overflow-hidden border border-border bg-code-surface",
          className
        )}
      >
        {/* The header is the toggle; the copy button sits beside it and never toggles. */}
        <Collapsible defaultOpen={defaultOpen}>
          <div className="flex h-10 items-center border-b border-border group-data-[state=closed]/collapsible:border-transparent">
            <CollapsibleTrigger
              className={cn(
                "flex h-full min-w-0 flex-1 items-center justify-between gap-3 pr-2 pl-4 text-left",
                "transition-colors hover:bg-surface-subtle active:bg-surface",
                "outline-none focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring"
              )}
            >
              <span data-code-title className="truncate font-mono text-xs text-muted-foreground">
                {title ?? lang}
              </span>
              <CollapsibleChevron />
            </CollapsibleTrigger>
            {copyable && (
              <div className="flex h-full items-center pr-2 pl-1">
                <CodeBlockCopyButton value={code} />
              </div>
            )}
          </div>
          {/* Capped at 480px so the open animation always travels the same short distance. */}
          <CollapsibleContent>
            <CodeBody html={highlighted} className="max-h-[480px] overflow-y-auto" />
          </CollapsibleContent>
        </Collapsible>
      </figure>
    )
  }

  return (
    <figure
      data-slot="code-block"
      data-lang={lang}
      data-line-numbers={showLineNumbers || undefined}
      className={cn(
        "group/code relative overflow-hidden border border-border bg-code-surface",
        className
      )}
    >
      {title !== undefined ? (
        <>
          <figcaption className="flex h-10 items-center justify-between gap-4 border-b border-border pr-2 pl-4">
            <span data-code-title className="truncate font-mono text-xs text-muted-foreground">
              {title}
            </span>
            {copyable && <CodeBlockCopyButton value={code} />}
          </figcaption>
          <CodeBody html={highlighted} />
        </>
      ) : copyable ? (
        // No header: the copy button gets its own column beside the code, so long
        // lines scroll inside their area and never run underneath the button.
        <div className="flex items-start">
          <CodeBody html={highlighted} className="min-w-0 flex-1" />
          <div className="shrink-0 pt-3.5 pr-2">
            <CodeBlockCopyButton value={code} />
          </div>
        </div>
      ) : (
        <CodeBody html={highlighted} />
      )}
    </figure>
  )
}

/** The highlighted code. Line numbers come from the parent's data-line-numbers. */
function CodeBody({ html, className }: { html: string; className?: string }) {
  return (
    <div
      className={cn(
        "overflow-x-auto py-4 font-mono text-[13px] leading-6",
        "[&_pre]:bg-transparent! [&_pre]:outline-none [&_code]:block [&_code]:w-max [&_code]:min-w-full",
        "[&_.line]:inline-block [&_.line]:w-full [&_.line]:px-4",
        "group-data-line-numbers/code:[&_code]:[counter-reset:line]",
        "group-data-line-numbers/code:[&_.line]:before:mr-5 group-data-line-numbers/code:[&_.line]:before:inline-block group-data-line-numbers/code:[&_.line]:before:w-4 group-data-line-numbers/code:[&_.line]:before:text-right group-data-line-numbers/code:[&_.line]:before:text-subtle-foreground group-data-line-numbers/code:[&_.line]:before:content-[counter(line)] group-data-line-numbers/code:[&_.line]:before:[counter-increment:line]",
        className
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

/** Inline code for prose. */
function InlineCode({ className, ...props }: React.ComponentProps<"code">) {
  return (
    <code
      data-slot="inline-code"
      className={cn("bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-foreground", className)}
      {...props}
    />
  )
}

export { CodeBlock, InlineCode, highlightCode }
export type { CodeBlockLang }
