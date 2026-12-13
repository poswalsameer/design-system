import { installCommand } from "@/helpers/registry"
import { PACKAGE_RUNNERS } from "@/constants/registry"
import { CodeBlock } from "@/components/components/code-block/(index)"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/components/tabs/(index)"

/**
 * The shadcn install command for a registry item, with one tab per package runner.
 * Only the active tab is rendered, so "Copy as .md" gets every variant from data-md.
 */
export function InstallCommand({ name }: { name: string }) {
  const markdown = PACKAGE_RUNNERS.map(
    (runner) => `${runner.label}:\n\n\`\`\`bash\n${installCommand(name, runner.id)}\n\`\`\``
  ).join("\n\n")

  return (
    <div data-md={markdown}>
      <Tabs defaultValue={PACKAGE_RUNNERS[0].id} className="gap-3">
        <TabsList className="-ml-3" aria-label="Package manager">
          {PACKAGE_RUNNERS.map((runner) => (
            <TabsTrigger key={runner.id} value={runner.id}>
              {runner.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {PACKAGE_RUNNERS.map((runner) => (
          <TabsContent key={runner.id} value={runner.id}>
            <CodeBlock code={installCommand(name, runner.id)} lang="bash" />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
