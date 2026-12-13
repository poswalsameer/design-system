import * as React from "react"
import {
  codeToHtml,
  createCssVariablesTheme,
  type BundledLanguage,
} from "shiki"

import { cn } from "@/helpers/cn"
import { CodeBlockCopyButton } from "@/components/code-block/copy-button"

/** Colors come from the --code-* tokens, so highlighting follows the active theme. */
const theme = createCssVariablesTheme({
  name: "sp-css-variables",
  variablePrefix: "--code-",
  variableDefaults: {},
  fontStyle: true,
})

async function highlightCode(code: string, lang: BundledLanguage | "text" = "tsx") {
  return codeToHtml(code, { lang, theme })
}

type CodeBlockProps = {
  code: string
  lang?: BundledLanguage | "text"
  /** Shown in the header bar. Falls back to the language name. */
  title?: string
  showLineNumbers?: boolean
  copyable?: boolean
  className?: string
}

/** Server component: highlighting runs at render time, no client-side Shiki. */
async function CodeBlock({
  code,
  lang = "tsx",
  title,
  showLineNumbers = false,
  copyable = true,
  className,
}: CodeBlockProps) {
  const html = await highlightCode(code.trimEnd(), lang)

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
        <figcaption className="flex h-10 items-center justify-between gap-4 border-b border-border pr-2 pl-4">
          <span className="truncate font-mono text-xs text-muted-foreground">{title}</span>
          {copyable && <CodeBlockCopyButton value={code} />}
        </figcaption>
      ) : (
        copyable && (
          <div className="absolute top-2 right-2 z-10">
            <CodeBlockCopyButton value={code} />
          </div>
        )
      )}
      <div
        className={cn(
          "overflow-x-auto py-4 font-mono text-[13px] leading-6",
          "[&_pre]:!bg-transparent [&_pre]:outline-none [&_code]:block [&_code]:w-max [&_code]:min-w-full",
          "[&_.line]:inline-block [&_.line]:w-full [&_.line]:px-4",
          "group-data-[line-numbers]/code:[&_code]:[counter-reset:line]",
          "group-data-[line-numbers]/code:[&_.line]:before:mr-5 group-data-[line-numbers]/code:[&_.line]:before:inline-block group-data-[line-numbers]/code:[&_.line]:before:w-4 group-data-[line-numbers]/code:[&_.line]:before:text-right group-data-[line-numbers]/code:[&_.line]:before:text-subtle-foreground group-data-[line-numbers]/code:[&_.line]:before:content-[counter(line)] group-data-[line-numbers]/code:[&_.line]:before:[counter-increment:line]",
          title === undefined && copyable && "[&_.line]:pr-12"
        )}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  )
}

/** Inline code for prose. */
function InlineCode({ className, ...props }: React.ComponentProps<"code">) {
  return (
    <code
      data-slot="inline-code"
      className={cn(
        "bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { CodeBlock, InlineCode, highlightCode }
