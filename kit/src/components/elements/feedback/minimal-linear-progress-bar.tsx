// Ported from MyUILibrary (MinimalLinearProgressBar) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export type ProgressBarColor =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger';

export type ProgressBarSize = 'sm' | 'md' | 'lg';

export interface MinimalLinearProgressBarProps {
  value?: number; // 0 to 100
  color?: ProgressBarColor;
  size?: ProgressBarSize;
  showValueLabel?: boolean;
  label?: string;
  isIndeterminate?: boolean;
  showAllShowcase?: boolean;
  className?: string;
}

export const MinimalLinearProgressBar: React.FC<MinimalLinearProgressBarProps> = ({
  value = 70, // Exactly ~70% as in the user screenshot
  color = 'default', // Solid black as in the user screenshot
  size = 'md',
  showValueLabel = false,
  label,
  isIndeterminate = false,
  showAllShowcase = false,
  className = '',
}) => {
  const [currentVal, setCurrentVal] = useState(value);

  const clampedVal = Math.min(Math.max(currentVal, 0), 100);



  const renderSingleBar = (
    val: number = clampedVal,
    c: ProgressBarColor = color,
    sz: ProgressBarSize = size,
    lbl?: string,
    showLabel: boolean = showValueLabel
  ) => {
    const sClass = { sm: 'h-1.5', md: 'h-3', lg: 'h-4' }[sz];
    const cClass = {
      default: 'bg-fg ',
      primary: 'bg-[#006FEE]',
      secondary: 'bg-[#7828C8]',
      success: 'bg-[#17C964]',
      warning: 'bg-[#F5A524]',
      danger: 'bg-[#F31260]',
    }[c];

    return (
      <div className="w-full select-none font-sans">
        {(lbl || showLabel) && (
          <div className="flex justify-between items-center mb-2 text-xs font-medium text-fg-body ">
            {lbl && <span>{lbl}</span>}
            {showLabel && <span className="font-mono text-[11px] font-bold">{Math.round(val)}%</span>}
          </div>
        )}

        {/* Outer Pill Track */}
        <div
          className={`w-full ${sClass} bg-[#F4F4F5] rounded-full overflow-hidden p-0 relative`}
        >
          {/* Inner Active Progress Fill */}
          <div
            className={`h-full rounded-full transition-all duration-300 ease-out ${cClass} ${
              isIndeterminate ? 'w-1/3 animate-[shimmer_1.5s_infinite_linear]' : ''
            }`}
            style={isIndeterminate ? undefined : { width: `${val}%` }}
          />
        </div>
      </div>
    );
  };

  if (!showAllShowcase) {
    return (
      <div className={`w-full max-w-md ${className}`}>
        {renderSingleBar(clampedVal, color, size, label, showValueLabel)}
      </div>
    );
  }

  // Showcase Mode: Includes Hero Minimalist bar + Interactive Slider + Color variants
  return (
    <div
      className={`w-full max-w-xl mx-auto flex flex-col gap-8 p-8 bg-surface rounded-3xl border border-line/90 shadow-xs ${className}`}
    >
      {/* 1. Exactly as in the user screenshot (Centered Minimalist 70% black bar) */}
      <div className="space-y-3">
        <span className="text-xs font-semibold text-fg-subtle">
          Varsayılan Hero İlerleme Çubuğu (Görseldeki Gibi %70)
        </span>
        <div className="p-8 bg-surface-muted/50 rounded-2xl flex items-center justify-center">
          {renderSingleBar(currentVal, 'default', 'md')}
        </div>
      </div>

      {/* 2. Interactive Slider to adjust percentage live */}
      <div className="space-y-2 pt-2 border-t border-line ">
        <div className="flex justify-between items-center text-xs font-bold text-fg-muted">
          <span>Canlı İlerleme Ayarı:</span>
          <span className="font-mono text-blue-600 dark:text-blue-400 text-sm">
            {currentVal}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={currentVal}
          onChange={(e) => setCurrentVal(Number(e.target.value))}
          className="w-full accent-black cursor-pointer"
        />
      </div>

      {/* 3. HeroUI Color Variants */}
      <div className="space-y-4 pt-2 border-t border-line ">
        <span className="text-xs font-semibold text-fg-subtle">
          Renk Temaları (HeroUI Paleti)
        </span>
        <div className="space-y-3">
          {renderSingleBar(currentVal, 'primary', 'sm', 'Primary (Mavi)', true)}
          {renderSingleBar(currentVal, 'success', 'sm', 'Success (Yeşil)', true)}
          {renderSingleBar(currentVal, 'warning', 'sm', 'Warning (Sarı)', true)}
          {renderSingleBar(currentVal, 'danger', 'sm', 'Danger (Kırmızı)', true)}
        </div>
      </div>
    </div>
  );
};

