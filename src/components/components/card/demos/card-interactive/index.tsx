import { ArrowUpRightIcon } from "lucide-react"

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/components/card/(index)"

const projects = [
  { title: "Design system", stack: "Next.js | Tailwind | Radix", href: "#" },
  { title: "Keyshade", stack: "React | Zustand | Jotai", href: "#" },
]

export default function CardInteractive() {
  return (
    <div className="grid w-full max-w-md gap-3">
      {projects.map((p) => (
        <Card key={p.title} variant="interactive" className="relative p-4">
          <CardHeader>
            <CardTitle>
              <a href={p.href} className="outline-none after:absolute after:inset-0">
                {p.title}
              </a>
            </CardTitle>
            <CardDescription className="text-xs">{p.stack}</CardDescription>
          </CardHeader>
          <ArrowUpRightIcon className="absolute top-4 right-4 size-4 text-muted-foreground" />
        </Card>
      ))}
    </div>
  )
}
