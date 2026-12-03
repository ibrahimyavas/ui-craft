// Ported from MyUILibrary (DashboardSkeleton) onto kit tokens.
import * as React from "react";
import { Skeleton,  SkeletonCircle } from "@/components/expressive/skeletons/base-skeleton";

export const DashboardSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`space-y-6 w-full ${className}`}>
      {/* Top Header Bar Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-surface border border-line/80 rounded-2xl">
        <div className="space-y-2">
          <Skeleton width="180px" height="24px" rounded="md" />
          <Skeleton width="280px" height="12px" rounded="sm" />
        </div>
        <div className="flex items-center gap-3">
          <Skeleton width="120px" height="36px" rounded="lg" />
          <Skeleton width="90px" height="36px" rounded="lg" />
        </div>
      </div>

      {/* 4 Stat KPI Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="p-5 bg-surface border border-line/80 rounded-2xl space-y-3"
          >
            <div className="flex items-center justify-between">
              <Skeleton width="80px" height="14px" rounded="sm" />
              <SkeletonCircle size={32} />
            </div>
            <Skeleton width="110px" height="28px" rounded="md" />
            <div className="flex items-center gap-2 pt-1">
              <Skeleton width="45px" height="16px" rounded="full" />
              <Skeleton width="90px" height="12px" rounded="sm" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Area Chart Skeleton */}
        <div className="lg:col-span-2 p-6 bg-surface border border-line/80 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <Skeleton width="140px" height="20px" rounded="md" />
            <Skeleton width="90px" height="28px" rounded="lg" />
          </div>
          <div className="h-[220px] w-full flex items-end justify-between gap-3 pt-6">
            {[40, 65, 30, 85, 55, 95, 70, 80, 60, 90, 75, 88].map((h, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <Skeleton width="100%" height={`${h}%`} rounded="sm" />
                <Skeleton width="20px" height="10px" rounded="sm" />
              </div>
            ))}
          </div>
        </div>

        {/* Donut Chart Skeleton */}
        <div className="p-6 bg-surface border border-line/80 rounded-2xl space-y-6 flex flex-col justify-between">
          <Skeleton width="130px" height="20px" rounded="md" />
          <div className="flex items-center justify-center py-4">
            <SkeletonCircle size={150} />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <Skeleton width="70px" height="12px" />
              <Skeleton width="40px" height="12px" />
            </div>
            <div className="flex justify-between">
              <Skeleton width="85px" height="12px" />
              <Skeleton width="40px" height="12px" />
            </div>
          </div>
        </div>
      </div>

      {/* Table & Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Orders Table Skeleton */}
        <div className="lg:col-span-2 p-6 bg-surface border border-line/80 rounded-2xl space-y-4">
          <Skeleton width="150px" height="20px" rounded="md" />
          <div className="space-y-3 pt-2">
            {Array.from({ length: 4 }).map((_, r) => (
              <div key={r} className="flex items-center justify-between py-2 border-b border-line ">
                <div className="flex items-center gap-3">
                  <SkeletonCircle size={28} />
                  <div className="space-y-1.5">
                    <Skeleton width="120px" height="14px" />
                    <Skeleton width="80px" height="10px" />
                  </div>
                </div>
                <Skeleton width="70px" height="14px" />
                <Skeleton width="60px" height="22px" rounded="full" />
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed Skeleton */}
        <div className="p-6 bg-surface border border-line/80 rounded-2xl space-y-4">
          <Skeleton width="120px" height="20px" rounded="md" />
          <div className="space-y-4 pt-2">
            {Array.from({ length: 4 }).map((_, a) => (
              <div key={a} className="flex items-start gap-3">
                <SkeletonCircle size={24} className="mt-0.5" />
                <div className="space-y-1.5 flex-1">
                  <Skeleton width="90%" height="12px" />
                  <Skeleton width="40%" height="10px" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

