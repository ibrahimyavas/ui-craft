// Ported from MyUILibrary (StorageUsageProgressBar) onto kit tokens.
import * as React from "react";

export interface StorageUsageProgressBarProps {
  title?: string;
  usedGB?: number;
  totalGB?: number;
  statusLabel?: string;
  statusLevel?: 'low' | 'medium' | 'high' | 'critical';
  className?: string;
}

export const StorageUsageProgressBar: React.FC<StorageUsageProgressBarProps> = ({
  title = 'Storage Usage',
  usedGB = 7.5,
  totalGB = 10,
  statusLabel = 'Medium',
  statusLevel = 'medium',
  className = '',
}) => {
  const percentage = Math.min(100, Math.round((usedGB / totalGB) * 100));

  const levelColors = {
    low: 'bg-emerald-500',
    medium: 'bg-amber-400',
    high: 'bg-orange-500',
    critical: 'bg-rose-500',
  };

  const barColor = levelColors[statusLevel] || levelColors.medium;

  return (
    <div
      className={`w-full max-w-md mx-auto bg-surface p-6 sm:p-7 rounded-3xl border border-line/80 shadow-md select-none ${className}`}
    >
      {/* 1. Header: Title & Status Badge */}
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-xs sm:text-sm font-bold text-fg ">
          {title}
        </h4>

        {/* Medium Badge */}
        <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-canvas-subtle text-fg border border-line/60 ">
          {statusLabel}
        </span>
      </div>

      {/* 2. Progress Bar Track (Dark Charcoal Background + Amber/Yellow Fill) */}
      <div className="w-full h-2 rounded-full bg-[#1C1E24] overflow-hidden">
        <div
          className={`h-full ${barColor} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* 3. Bottom Labels: Used text & Percentage */}
      <div className="flex items-center justify-between mt-3 text-[11px] font-sans text-fg-subtle ">
        <span>
          {usedGB} GB of {totalGB} GB used
        </span>
        <span className="font-semibold text-fg-body ">
          {percentage}%
        </span>
      </div>
    </div>
  );
};

