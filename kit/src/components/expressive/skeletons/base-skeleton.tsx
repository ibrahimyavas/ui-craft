// Ported from MyUILibrary (BaseSkeleton) onto kit tokens.
import * as React from "react";
import { SkeletonProps, SkeletonTextProps } from "@/components/expressive/skeletons/loading.types";

export const Skeleton: React.FC<SkeletonProps> = ({
  width,
  height,
  animate = 'shimmer',
  rounded = 'md',
  className = '',
}) => {
  const roundedMap = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
    '2xl': 'rounded-3xl',
    full: 'rounded-full',
  };

  const animClass =
    animate === 'shimmer'
      ? 'relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-surface/20 before:to-transparent'
      : animate === 'pulse'
      ? 'animate-pulse'
      : '';

  return (
    <div
      className={`bg-line/80 ${roundedMap[rounded]} ${animClass} ${className}`}
      style={{
        width: width !== undefined ? width : undefined,
        height: height !== undefined ? height : undefined,
      }}
    />
  );
};

export const SkeletonText: React.FC<SkeletonTextProps> = ({
  lines = 3,
  gap = 2,
  lastLineWidth = '60%',
  animate = 'shimmer',
  className = '',
}) => {
  return (
    <div className={`space-y-${gap} ${className}`}>
      {Array.from({ length: lines }).map((_, idx) => {
        const isLast = idx === lines - 1;
        return (
          <Skeleton
            key={idx}
            height="12px"
            width={isLast ? lastLineWidth : '100%'}
            rounded="sm"
            animate={animate}
          />
        );
      })}
    </div>
  );
};

export const SkeletonCircle: React.FC<{ size?: number | string; animate?: 'shimmer' | 'pulse'; className?: string }> = ({
  size = 40,
  animate = 'shimmer',
  className = '',
}) => {
  return (
    <Skeleton
      width={size}
      height={size}
      rounded="full"
      animate={animate}
      className={`shrink-0 ${className}`}
    />
  );
};

