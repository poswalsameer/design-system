/** A work-experience entry built from tokens only: the text hierarchy example on the Colors page. */
export function ExperienceEntry() {
  return (
    <div data-md-ignore className="border border-border p-6">
      <div className="flex flex-col gap-3 sm:gap-2">
        <div className="flex flex-col items-start justify-between gap-1 sm:flex-row sm:gap-4">
          <h3 className="text-base font-medium text-foreground">
            Founding Engineer{" "}
            <span className="text-muted-foreground">
              at <span className="underline underline-offset-2">Referrush</span>
            </span>
          </h3>
          <time className="text-xs whitespace-nowrap text-muted-foreground sm:text-sm">
            Jan 2025 – Present
          </time>
        </div>
        <ul className="ml-4 flex list-outside list-disc flex-col gap-1.5 text-sm text-foreground-secondary marker:text-subtle-foreground">
          <li className="pl-1 leading-relaxed">
            Owned the backend and serverless infrastructure for a referral SaaS.
          </li>
          <li className="pl-1 leading-relaxed">
            Built a Pub/Sub order pipeline processing 1.5M orders a day.
          </li>
        </ul>
      </div>
    </div>
  )
}
