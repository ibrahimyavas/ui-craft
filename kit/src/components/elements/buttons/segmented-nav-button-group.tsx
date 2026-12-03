// Ported from MyUILibrary (SegmentedNavButtonGroup) onto kit tokens.
import * as React from "react";

export interface SegmentedNavButtonGroupProps {
  variant?: 'two-button' | 'three-button';
  prevLabel?: string;
  nextLabel?: string;
  centerLabel?: string;
  onPrev?: () => void;
  onNext?: () => void;
  onCenter?: () => void;
  disabledPrev?: boolean;
  disabledNext?: boolean;
  disabledCenter?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showBothVariantsShowcase?: boolean;
  className?: string;
}

export const SegmentedNavButtonGroup: React.FC<SegmentedNavButtonGroupProps> = ({
  variant = 'two-button',
  prevLabel = 'Prev',
  nextLabel = 'Next',
  centerLabel = 'Now',
  onPrev,
  onNext,
  onCenter,
  disabledPrev = false,
  disabledNext = false,
  disabledCenter = false,
  size = 'md',
  showBothVariantsShowcase = false,
  className = '',
}) => {
  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5',
    md: 'text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5',
    lg: 'text-sm sm:text-base px-6 py-3',
  };

  const renderGroup = (mode: 'two-button' | 'three-button') => (
    <div
      className={`inline-flex items-center rounded-xl bg-surface border border-line/90 shadow-2xs overflow-hidden divide-x divide-line/90 select-none ${className}`}
    >
      {/* 1. Prev Button */}
      <button
        type="button"
        onClick={onPrev}
        disabled={disabledPrev}
        className={`${sizeStyles[size]} font-medium text-fg hover:bg-surface-muted active:bg-canvas-subtle transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none`}
      >
        {prevLabel}
      </button>

      {/* 2. Middle 'Now' Button (Only for three-button variant) */}
      {mode === 'three-button' && (
        <button
          type="button"
          onClick={onCenter}
          disabled={disabledCenter}
          className={`${sizeStyles[size]} font-medium text-fg hover:bg-surface-muted active:bg-canvas-subtle transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none`}
        >
          {centerLabel}
        </button>
      )}

      {/* 3. Next Button */}
      <button
        type="button"
        onClick={onNext}
        disabled={disabledNext}
        className={`${sizeStyles[size]} font-medium text-fg hover:bg-surface-muted active:bg-canvas-subtle transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none`}
      >
        {nextLabel}
      </button>
    </div>
  );

  if (showBothVariantsShowcase) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
        {/* Left: 2-Button Group (Prev | Next) */}
        {renderGroup('two-button')}

        {/* Right: 3-Button Group (Prev | Now | Next) */}
        {renderGroup('three-button')}
      </div>
    );
  }

  return renderGroup(variant);
};

