import React, { memo } from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface TokenCardSkeletonProps {
  className?: string;
}

export const TokenCardSkeleton = memo(function TokenCardSkeleton({
  className,
}: TokenCardSkeletonProps) {
  return (
    <div className={cn("token-card p-3 bg-card", className)}>
      <div className="flex gap-3">
        {/* Image skeleton */}
        <Skeleton className="w-14 h-14 rounded-lg shrink-0" />

        {/* Content skeleton */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-3 w-24" />
              </div>
              <div className="flex items-center gap-2 mt-1.5">
                <Skeleton className="h-3 w-8" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
            <div className="text-right">
              <Skeleton className="h-4 w-16 ml-auto" />
              <Skeleton className="h-3 w-12 ml-auto mt-1" />
            </div>
          </div>

          {/* Progress bar skeleton */}
          <div className="flex items-center gap-2 mt-2">
            <Skeleton className="h-3 w-12" />
            <Skeleton className="h-3 w-10" />
            <Skeleton className="h-1.5 w-12 rounded-full" />
          </div>
        </div>
      </div>

      {/* Bottom row skeleton */}
      <div className="flex items-center justify-between mt-2">
        <Skeleton className="h-3 w-24" />
        <div className="flex gap-2">
          <Skeleton className="h-3 w-8" />
          <Skeleton className="h-3 w-10" />
          <Skeleton className="h-3 w-8" />
        </div>
      </div>
    </div>
  );
});

export const TokenColumnSkeleton = memo(function TokenColumnSkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <TokenCardSkeleton key={i} />
      ))}
    </div>
  );
});
