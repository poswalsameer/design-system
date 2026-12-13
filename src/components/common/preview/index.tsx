import * as React from "react"

import { cn } from "@/helpers/cn"
import { CodeBlock } from "@/components/components/code-block/(index)"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/components/tabs/(index)"

/** A live demo with a Code tab. "Copy as .md" gets the demo's source instead of the preview. */
export function Preview({
  children,
  code,
  lang = "tsx",
  className,
}: {
  children: React.ReactNode
  code: string
  lang?: "tsx" | "css" | "bash"
  className?: string
}) {
  return (
    <div data-md={`\`\`\`${lang}\n${code.trimEnd()}\n\`\`\``}>
      <Tabs defaultValue="preview" className="gap-3">
        <TabsList className="-ml-3">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="preview">
          <div
            className={cn(
              "flex min-h-44 flex-wrap items-center justify-center gap-4 border border-border p-6 sm:p-10",
              className
            )}
          >
            {children}
          </div>
        </TabsContent>
        <TabsContent value="code">
          <CodeBlock code={code} lang={lang} className="max-h-[480px] overflow-y-auto" />
        </TabsContent>
      </Tabs>
    </div>
  )
}
