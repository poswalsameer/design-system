import { ScrollArea } from "@/components/components/scroll-area/(index)"

const shots = ["Volleyball", "Keyboards", "Chess", "Cubes", "Emulation", "Travel", "Desk setup"]

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea orientation="horizontal" className="w-full max-w-md border border-border">
      <div className="flex w-max gap-3 p-4">
        {shots.map((label) => (
          <figure key={label} className="flex w-36 shrink-0 flex-col gap-2">
            <div className="aspect-[4/3] w-full border border-border-subtle bg-skeleton" />
            <figcaption className="text-xs text-muted-foreground">{label}</figcaption>
          </figure>
        ))}
      </div>
    </ScrollArea>
  )
}
