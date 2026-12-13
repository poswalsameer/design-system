import { Skeleton } from "@/components/components/skeleton/(index)"

export default function SkeletonDefault() {
  return (
    <div aria-busy="true" aria-label="Loading" className="flex w-full max-w-sm flex-col gap-5">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton className="size-10" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-1/3" />
          </div>
          <Skeleton className="h-7 w-14" />
        </div>
      ))}
    </div>
  )
}
