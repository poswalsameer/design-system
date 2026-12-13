import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  TerminalIcon,
  TriangleAlertIcon,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/components/alert/(index)"

export default function AlertVariants() {
  return (
    <div className="grid w-full max-w-lg gap-3">
      <Alert>
        <TerminalIcon />
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>You can add components with the shadcn CLI.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <InfoIcon />
        <AlertTitle>Scheduled maintenance</AlertTitle>
        <AlertDescription>Payouts pause Sunday 02:00–02:30 IST.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CircleCheckIcon />
        <AlertTitle>Deployment complete</AlertTitle>
        <AlertDescription>design.sameerposwal.in is live.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlertIcon />
        <AlertTitle>Approaching rate limit</AlertTitle>
        <AlertDescription>You have used 90% of this month&apos;s API quota.</AlertDescription>
      </Alert>
      <Alert variant="danger">
        <CircleAlertIcon />
        <AlertTitle>Webhook failing</AlertTitle>
        <AlertDescription>
          The last 12 deliveries returned 500. Check your endpoint.
        </AlertDescription>
      </Alert>
    </div>
  )
}
