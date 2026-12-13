import { CircleCheckIcon } from "lucide-react"

import { Badge } from "@/components/components/badge/(index)"

const skills = ["React.js", "Next.js", "TypeScript", "Golang", "GCP", "Postgres"]

export default function BadgeVariants() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap justify-center gap-2">
        {skills.map((s) => (
          <Badge key={s}>{s}</Badge>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Badge variant="solid" size="sm">
          New
        </Badge>
        <Badge variant="outline" size="sm">
          v0.1.0
        </Badge>
        <Badge variant="success" size="sm">
          <CircleCheckIcon /> Live
        </Badge>
        <Badge variant="warning" size="sm">
          Degraded
        </Badge>
        <Badge variant="danger" size="sm">
          Failed
        </Badge>
        <Badge variant="info" size="sm">
          Beta
        </Badge>
        <Badge size="sm" asChild>
          <a href="https://sameerposwal.in" target="_blank" rel="noopener noreferrer">
            Link badge
          </a>
        </Badge>
      </div>
    </div>
  )
}
