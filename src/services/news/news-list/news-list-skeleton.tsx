import { Skeleton } from "@/shared/ui/kit";

export function NewsListSkeleton({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
    </div>
  );
}
