export function ElevationSamples() {
  return (
    <div data-md-ignore className="grid gap-4 sm:grid-cols-2">
      <div className="flex h-28 items-center justify-center border border-border text-sm text-muted-foreground">
        Flat · border only
      </div>
      <div className="flex h-28 items-center justify-center border border-border bg-popover text-sm text-muted-foreground shadow-popover">
        Floating · shadow-popover
      </div>
    </div>
  )
}
