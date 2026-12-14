import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container-x pt-20 md:pt-28" aria-busy="true" aria-label="Loading product">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="grid gap-4 lg:col-span-7 lg:grid-cols-[72px_1fr]">
          <div className="hidden flex-col gap-3 lg:flex">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="aspect-[4/5] w-full" />
            ))}
          </div>
          <Skeleton className="aspect-[4/5] w-full rounded-lg" />
        </div>
        <div className="space-y-5 lg:col-span-5">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-16 w-4/5" />
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-20 w-full" />
          <div className="flex gap-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="size-10 rounded-full" />
            ))}
          </div>
          <Skeleton className="h-14 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}
