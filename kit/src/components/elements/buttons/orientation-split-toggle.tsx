// Ported from MyUILibrary (OrientationSplitToggle) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export type SplitOrientation = 'vertical' | 'horizontal';

export interface OrientationSplitToggleProps {
  value?: SplitOrientation;
  defaultValue?: SplitOrientation;
  onChange?: (orientation: SplitOrientation) => void;
  size?: 'sm' | 'md' | 'lg';
  theme?: 'light' | 'dark';
  showInteractiveDemo?: boolean;
  className?: string;
}

export const OrientationSplitToggle: React.FC<OrientationSplitToggleProps> = ({
  value,
  defaultValue = 'vertical',
  onChange,
  size = 'md',
  theme = 'light',
  showInteractiveDemo = false,
  className = '',
}) => {
  const [internalValue, setInternalValue] = useState<SplitOrientation>(
    value ?? defaultValue
  );

  const currentOrientation = value ?? internalValue;

  const handleSelect = (orientation: SplitOrientation) => {
    if (value === undefined) {
      setInternalValue(orientation);
    }
    onChange?.(orientation);
  };

  const sizeClasses = {
    sm: {
      container: 'p-1 rounded-xl gap-0.5',
      button: 'w-8 h-8 rounded-lg',
      icon: 16,
    },
    md: {
      container: 'p-1.5 rounded-2xl gap-1',
      button: 'w-10 h-10 rounded-xl',
      icon: 20,
    },
    lg: {
      container: 'p-2 rounded-2xl gap-1.5',
      button: 'w-12 h-12 rounded-xl',
      icon: 24,
    },
  }[size];

  const themeClasses =
    theme === 'light'
      ? {
          container: 'bg-[#E5E7EB] border border-line-strong/80 shadow-xs',
          divider: 'bg-line-strong',
          activeBtn: 'bg-surface text-fg shadow-sm ring-1 ring-black/5',
          inactiveBtn: 'text-fg-body hover:text-fg hover:bg-black/5',
        }
      : {
          container: 'bg-[#181B22] border border-slate-800 shadow-inner',
          divider: 'bg-inverse',
          activeBtn: 'bg-inverse text-white shadow-sm ring-1 ring-surface/10',
          inactiveBtn: 'text-fg-subtle hover:text-white hover:bg-surface/5',
        };

  const renderContent = () => (
    <div
      role="group"
      aria-label="Split layout orientation"
      className={`inline-flex items-center select-none ${themeClasses.container} ${sizeClasses.container} ${className}`}
    >
      {/* 1. Vertical Split Button */}
      <button
        type="button"
        title="Dikey Bölme (Vertical Split)"
        aria-label="Vertical Split"
        aria-pressed={currentOrientation === 'vertical'}
        onClick={() => handleSelect('vertical')}
        className={`flex items-center justify-center transition-all duration-150 cursor-pointer ${
          sizeClasses.button
        } ${
          currentOrientation === 'vertical'
            ? themeClasses.activeBtn
            : themeClasses.inactiveBtn
        }`}
      >
        <svg
          width={sizeClasses.icon}
          height={sizeClasses.icon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Rounded outer bounds */}
          <rect x="3" y="3" width="18" height="18" rx="4" />
          {/* Dashed vertical divider line */}
          <line x1="12" y1="3" x2="12" y2="21" strokeDasharray="3 3" />
        </svg>
      </button>

      {/* Central subtle divider line */}
      <div className={`w-[1px] h-5 ${themeClasses.divider} mx-0.5`} />

      {/* 2. Horizontal Split Button */}
      <button
        type="button"
        title="Yatay Bölme (Horizontal Split)"
        aria-label="Horizontal Split"
        aria-pressed={currentOrientation === 'horizontal'}
        onClick={() => handleSelect('horizontal')}
        className={`flex items-center justify-center transition-all duration-150 cursor-pointer ${
          sizeClasses.button
        } ${
          currentOrientation === 'horizontal'
            ? themeClasses.activeBtn
            : themeClasses.inactiveBtn
        }`}
      >
        <svg
          width={sizeClasses.icon}
          height={sizeClasses.icon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Rounded outer bounds */}
          <rect x="3" y="3" width="18" height="18" rx="4" />
          {/* Dashed horizontal divider line */}
          <line x1="3" y1="12" x2="21" y2="12" strokeDasharray="3 3" />
        </svg>
      </button>
    </div>
  );

  if (!showInteractiveDemo) {
    return renderContent();
  }

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-md">
      {renderContent()}

      {/* Live Interactive Split Preview Box */}
      <div className="w-full h-36 bg-inverse/90 border border-slate-800 rounded-2xl p-2.5 flex gap-2 transition-all duration-300">
        <div
          className={`flex gap-2 w-full h-full ${
            currentOrientation === 'vertical' ? 'flex-row' : 'flex-col'
          }`}
        >
          <div className="flex-1 bg-inverse/80 border border-dashed border-slate-700 rounded-xl flex items-center justify-center text-[11px] font-mono text-fg-subtle">
            Panel A
          </div>
          <div className="flex-1 bg-inverse/80 border border-dashed border-slate-700 rounded-xl flex items-center justify-center text-[11px] font-mono text-fg-subtle">
            Panel B
          </div>
        </div>
      </div>
    </div>
  );
};

