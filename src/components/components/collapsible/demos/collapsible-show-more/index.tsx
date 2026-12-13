import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/components/collapsible/(index)"

export default function CollapsibleShowMore() {
  return (
    <Collapsible className="flex w-full max-w-md flex-col gap-2 text-sm leading-relaxed text-foreground-secondary">
      <p>
        Owned the backend and serverless infrastructure powering a referral SaaS serving 150+
        merchants.
      </p>
      <CollapsibleContent>
        <p>
          Architected a Pub/Sub order pipeline processing 1.5M Shopify orders a day, built the
          transactional email infrastructure end to end, and moved analytics onto ClickHouse.
        </p>
      </CollapsibleContent>
      <CollapsibleTrigger className="w-fit text-foreground underline underline-offset-2 outline-none focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ring">
        <span className="group-data-[state=open]/collapsible-trigger:hidden">Show more</span>
        <span className="hidden group-data-[state=open]/collapsible-trigger:inline">Show less</span>
      </CollapsibleTrigger>
    </Collapsible>
  )
}
