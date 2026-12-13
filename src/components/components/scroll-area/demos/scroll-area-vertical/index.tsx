import { ScrollArea } from "@/components/components/scroll-area/(index)"

const skills = [
  "React.js",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Express.js",
  "Tailwind",
  "ShadCN",
  "Python",
  "Golang",
  "GCP",
  "Serverless",
  "Postgres",
  "MongoDB",
  "LangChain",
  "LangGraph",
  "WebSockets",
  "Docker",
  "Zustand",
  "Jotai",
  "React Native",
  "FastAPI",
  "Firebase",
  "AWS",
  "Vercel",
  "Netlify",
  "Expo",
  "Git",
]

export default function ScrollAreaVertical() {
  return (
    <ScrollArea className="h-72 w-56 border border-border">
      <div className="p-4">
        <div className="pb-3 text-xs text-subtle-foreground">Skills · {skills.length}</div>
        {skills.map((skill) => (
          <div
            key={skill}
            className="border-b border-border-subtle py-2 text-sm text-foreground-secondary last:border-0"
          >
            {skill}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
