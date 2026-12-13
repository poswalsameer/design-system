import { BookmarkIcon, CopyIcon, MailIcon, Share2Icon } from "lucide-react"

import { Button } from "@/components/components/button/(index)"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/components/tooltip/(index)"

const links = [
  { label: "Copy link", Icon: CopyIcon },
  { label: "Share", Icon: Share2Icon },
  { label: "Bookmark", Icon: BookmarkIcon },
  { label: "Email", Icon: MailIcon },
]

export default function TooltipDefault() {
  return (
    <div className="flex items-center gap-2">
      {links.map(({ label, Icon }) => (
        <Tooltip key={label}>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label={label}>
              <Icon />
            </Button>
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}
