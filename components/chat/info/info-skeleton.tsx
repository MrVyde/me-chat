"use client";

import { Skeleton } from "@/components/ui/skeleton";

export function InfoSkeleton() {
  return (
    <div className="space-y-8 p-6">
      <div className="flex flex-col items-center">
        <Skeleton className="h-24 w-24 rounded-full" />

        <Skeleton className="mt-4 h-6 w-40" />

        <Skeleton className="mt-2 h-4 w-24" />
      </div>

      <div className="space-y-5">
        <div className="space-y-2">
          <Skeleton className="h-4 w-24" />

          <Skeleton className="h-4 w-full" />

          <Skeleton className="h-4 w-4/5" />
        </div>

        <div className="space-y-3">
          <Skeleton className="h-4 w-20" />

          <div className="space-y-3">
            {Array.from({ length: 4 }).map(
              (_, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
                >
                  <Skeleton className="h-10 w-10 rounded-full" />

                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-32" />

                    <Skeleton className="h-3 w-24" />
                  </div>

                  <Skeleton className="h-3 w-12" />
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}