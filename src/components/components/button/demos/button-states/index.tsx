import { LoaderIcon } from "lucide-react"

import { Button } from "@/components/components/button/(index)"

export default function ButtonStates() {
  return (
    <>
      <Button disabled>Disabled</Button>
      <Button variant="secondary" disabled>
        <LoaderIcon className="animate-spin" /> Saving
      </Button>
      <Button variant="outline" asChild>
        <a href="https://sameerposwal.in" target="_blank" rel="noopener noreferrer">
          Open sameerposwal.in
        </a>
      </Button>
    </>
  )
}
