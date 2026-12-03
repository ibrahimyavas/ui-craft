// Ported from MyUILibrary (ContentSkeletons) onto kit tokens.
import * as React from "react";
import { Skeleton, SkeletonText, SkeletonCircle } from "@/components/expressive/skeletons/base-skeleton";

export const UserProfileSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full bg-surface border border-line/80 rounded-3xl overflow-hidden shadow-sm ${className}`}>
      {/* Cover Banner Skeleton */}
      <Skeleton height="160px" rounded="none" className="w-full" />

      <div className="p-6 sm:p-8 space-y-6">
        {/* Profile Info Row with Avatar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-16 sm:-mt-20">
          <div className="flex items-end gap-4">
            <div className="p-1.5 bg-surface rounded-full shadow-lg">
              <SkeletonCircle size={96} />
            </div>
            <div className="space-y-2 pb-2">
              <Skeleton width="160px" height="24px" rounded="md" />
              <Skeleton width="110px" height="14px" rounded="sm" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Skeleton width="100px" height="38px" rounded="xl" />
            <Skeleton width="38px" height="38px" rounded="xl" />
          </div>
        </div>

        {/* Bio Skeleton */}
        <SkeletonText lines={2} lastLineWidth="70%" gap={2} />

        {/* User Stats Pills */}
        <div className="flex items-center gap-6 py-3 border-y border-line ">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-1">
              <Skeleton width="45px" height="18px" rounded="sm" />
              <Skeleton width="60px" height="10px" rounded="sm" />
            </div>
          ))}
        </div>

        {/* Tabs Bar Skeleton */}
        <div className="flex items-center gap-3">
          <Skeleton width="80px" height="32px" rounded="lg" />
          <Skeleton width="80px" height="32px" rounded="lg" />
          <Skeleton width="80px" height="32px" rounded="lg" />
        </div>
      </div>
    </div>
  );
};

export const TableSkeleton: React.FC<{ rows?: number; columns?: number; className?: string }> = ({
  rows = 5,
  columns = 5,
  className = '',
}) => {
  return (
    <div className={`w-full bg-surface border border-line/80 rounded-2xl overflow-hidden shadow-sm p-5 space-y-4 ${className}`}>
      {/* Table Toolbar Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Skeleton width="220px" height="36px" rounded="xl" />
        <div className="flex items-center gap-2">
          <Skeleton width="90px" height="36px" rounded="xl" />
          <Skeleton width="90px" height="36px" rounded="xl" />
        </div>
      </div>

      {/* Table Rows Skeleton */}
      <div className="space-y-3 pt-2">
        {/* Header Skeleton */}
        <div className="grid grid-cols-5 gap-4 py-2 border-b border-line ">
          {Array.from({ length: columns }).map((_, c) => (
            <Skeleton key={c} width="65%" height="14px" rounded="sm" />
          ))}
        </div>

        {/* Data Rows Skeleton */}
        {Array.from({ length: rows }).map((_, r) => (
          <div
            key={r}
            className="grid grid-cols-5 gap-4 py-3 items-center border-b border-line "
          >
            <div className="flex items-center gap-2.5">
              <SkeletonCircle size={24} />
              <Skeleton width="80px" height="14px" />
            </div>
            <Skeleton width="90px" height="14px" />
            <Skeleton width="50px" height="14px" />
            <Skeleton width="70px" height="20px" rounded="full" />
            <div className="flex justify-end">
              <Skeleton width="24px" height="24px" rounded="md" />
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Skeleton */}
      <div className="flex items-center justify-between pt-2">
        <Skeleton width="120px" height="14px" />
        <div className="flex items-center gap-1.5">
          <Skeleton width="28px" height="28px" rounded="lg" />
          <Skeleton width="28px" height="28px" rounded="lg" />
          <Skeleton width="28px" height="28px" rounded="lg" />
        </div>
      </div>
    </div>
  );
};

