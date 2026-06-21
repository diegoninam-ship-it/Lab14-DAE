import { Skeleton } from '@/components/ui/skeleton'

export default function MovieCardSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="w-full aspect-[2/3] rounded-xl" />
      <Skeleton className="h-4 w-3/4 rounded" />
      <Skeleton className="h-3 w-1/4 rounded" />
    </div>
  )
}