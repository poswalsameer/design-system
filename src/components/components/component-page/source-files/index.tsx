import { CodeBlock } from "@/components/components/code-block/(index)"
import { readComponentSource } from "@/functions/source"

/** Collapsible source for each file of a component, for copying in by hand. */
export function SourceFiles({ files }: { files: string[] }) {
  return files.map((file) => (
    <details key={file} className="group">
      <summary className="cursor-pointer list-none text-sm text-muted-foreground underline underline-offset-2 transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Show</span>
        <span className="hidden group-open:inline">Hide</span> components/{file}
      </summary>
      <CodeBlock code={readComponentSource(file)} title={`components/${file}`} className="mt-4" />
    </details>
  ))
}
