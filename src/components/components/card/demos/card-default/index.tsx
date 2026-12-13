import { Button } from "@/components/components/button/(index)"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/components/card/(index)"
import { Badge } from "@/components/components/badge/(index)"

export default function CardDefault() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Order webhook pipeline</CardTitle>
        <CardDescription>GCP Pub/Sub · 1.5M orders/day</CardDescription>
        <CardAction>
          <Badge variant="success" size="sm">
            Live
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        Asynchronous ingestion for Shopify orders, built to scale without dropping events.
      </CardContent>
      <CardFooter>
        <Button size="sm">Open</Button>
        <Button size="sm" variant="ghost">
          Logs
        </Button>
      </CardFooter>
    </Card>
  )
}
