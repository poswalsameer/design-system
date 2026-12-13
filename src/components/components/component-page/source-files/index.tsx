import { readComponentSource } from "@/functions/source"
import { CodeBlock } from "@/components/components/code-block/(index)"

/** Each file of a component as a collapsible code block, for copying in by hand. */
export function SourceFiles({ files }: { files: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      {files.map((file) => (
        <CodeBlock
          key={file}
          code={readComponentSource(file)}
          title={`components/${file}`}
          collapsible
        />
      ))}
    </div>
  )
}
