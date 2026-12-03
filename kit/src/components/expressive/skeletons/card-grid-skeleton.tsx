// Ported from MyUILibrary (CardGridSkeleton) onto kit tokens.
import * as React from "react";
import { Skeleton, SkeletonText, SkeletonCircle } from "@/components/expressive/skeletons/base-skeleton";

export const CardGridSkeleton: React.FC<{ count?: number; className?: string }> = ({
  count = 3,
  className = '',
}) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="p-5 bg-surface border border-line/80 rounded-3xl space-y-4 shadow-sm"
        >
          {/* Card Media Preview Skeleton */}
          <Skeleton height="180px" rounded="xl" className="w-full" />

          {/* Tag & Date Skeleton */}
          <div className="flex items-center justify-between pt-1">
            <Skeleton width="70px" height="18px" rounded="full" />
            <Skeleton width="60px" height="12px" rounded="sm" />
          </div>

          {/* Title & Description Skeleton */}
          <div className="space-y-2">
            <Skeleton width="85%" height="20px" rounded="md" />
            <SkeletonText lines={3} lastLineWidth="50%" gap={2} />
          </div>

          {/* Author Footer Skeleton */}
          <div className="pt-3 border-t border-line flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <SkeletonCircle size={32} />
              <div className="space-y-1">
                <Skeleton width="90px" height="12px" />
                <Skeleton width="50px" height="10px" />
              </div>
            </div>
            <Skeleton width="32px" height="32px" rounded="lg" />
          </div>
        </div>
      ))}
    </div>
  );
};

