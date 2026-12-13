import { ArrowRightIcon, PlusIcon, SettingsIcon } from "lucide-react"

import { Button } from "@/components/components/button/(index)"

export default function ButtonSizes() {
  return (
    <>
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">
        Large <ArrowRightIcon />
      </Button>
      <Button variant="outline">
        <PlusIcon /> New project
      </Button>
      <Button variant="outline" size="icon" aria-label="Add">
        <PlusIcon />
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="Settings">
        <SettingsIcon />
      </Button>
    </>
  )
}
