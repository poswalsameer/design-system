import { Input } from "@/components/components/input/(index)"
import { Label } from "@/components/components/label/(index)"
import { Switch } from "@/components/components/switch/(index)"
import {
  Collapsible,
  CollapsibleChevron,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/components/collapsible/(index)"

export default function CollapsibleSettings() {
  return (
    <Collapsible className="w-full max-w-sm border border-border">
      <CollapsibleTrigger className="flex h-11 w-full items-center justify-between gap-3 px-4 text-left text-sm font-medium text-foreground transition-colors outline-none hover:bg-surface-subtle focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring active:bg-surface">
        Advanced settings
        <CollapsibleChevron />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col gap-4 border-t border-border p-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="webhook">Webhook URL</Label>
            <Input id="webhook" placeholder="https://example.com/hooks/orders" />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="retries">Retry failed deliveries</Label>
            <Switch id="retries" defaultChecked />
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
