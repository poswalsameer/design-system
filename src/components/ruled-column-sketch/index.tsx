/** A miniature of the ruled-column layout. */
export function RuledColumnSketch() {
  return (
    <div data-md-ignore className="overflow-hidden border border-border-subtle p-4 sm:p-8">
      <div className="mx-auto max-w-sm border-x border-border">
        <div className="border-b border-border px-6 py-4">
          <div className="text-lg font-medium tracking-tight text-foreground">
            Hi, I&apos;m Sameer
          </div>
          <div className="text-xs text-foreground-secondary">Passionate engineer from India.</div>
        </div>
        <div className="flex flex-col gap-3 border-b border-border px-6 py-6">
          <div className="text-sm font-medium text-foreground">Skills</div>
          <div className="flex flex-wrap gap-2">
            {["React", "Go", "GCP"].map((skill) => (
              <span key={skill} className="bg-surface px-2 py-0.5 text-xs text-foreground">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2 px-6 py-6">
          <div className="text-sm font-medium text-foreground">Education</div>
          <div className="h-2 w-3/4 bg-skeleton" />
        </div>
      </div>
    </div>
  )
}
