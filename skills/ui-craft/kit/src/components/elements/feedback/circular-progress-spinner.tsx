// Ported from MyUILibrary (CircularProgressSpinner) onto kit tokens.
import * as React from "react";

export type CircularSpinnerColor =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'default';

export type CircularSpinnerSize = 'sm' | 'md' | 'lg' | 'xl';

export interface CircularProgressSpinnerProps {
  size?: CircularSpinnerSize | number;
  color?: CircularSpinnerColor;
  strokeWidth?: number;
  value?: number; // 0 to 100 for determinate mode, undefined for indeterminate continuous spin
  showValueLabel?: boolean;
  label?: string;
  showAllShowcase?: boolean;
  className?: string;
}

export const CircularProgressSpinner: React.FC<CircularProgressSpinnerProps> = ({
  size = 'md',
  color = 'primary',
  strokeWidth: _strokeWidth,
  value,
  showValueLabel = false,
  label,
  showAllShowcase = false,
  className = '',
}) => {
  // Dimensions map

  // Default stroke width proportional to size


  // Colors map inspired by HeroUI / NextUI
  const colorMap = {
    primary: '#006FEE', // Vibrant electric royal blue as in user screenshot
    secondary: '#7828C8',
    success: '#17C964',
    warning: '#F5A524',
    danger: '#F31260',
    default: '#71717A',
  };


  // Determinate vs Indeterminate

  const renderSingleSpinner = (
    c: CircularSpinnerColor = color,
    sz: CircularSpinnerSize = typeof size === 'string' ? size : 'md',
    val?: number,
    txt?: string
  ) => {
    const sVal = { sm: 24, md: 44, lg: 64, xl: 88 }[sz];
    const sWidth = sVal <= 28 ? 2.5 : sVal <= 48 ? 3.5 : 4.5;
    const rad = (sVal - sWidth) / 2;
    const circ = 2 * Math.PI * rad;
    const determinate = typeof val === 'number';
    const cVal = determinate ? Math.min(Math.max(val, 0), 100) : 32;
    const offset = circ - (cVal / 100) * circ;
    const strokeCol = colorMap[c];

    return (
      <div className="inline-flex flex-col items-center justify-center gap-2 select-none">
        <div
          className="relative inline-flex items-center justify-center"
          style={{ width: sVal, height: sVal }}
        >
          <svg
            width={sVal}
            height={sVal}
            viewBox={`0 0 ${sVal} ${sVal}`}
            className={`transform -rotate-90 ${determinate ? '' : 'animate-spin'}`}
            style={{
              animationDuration: determinate ? undefined : '0.85s',
              animationTimingFunction: 'linear',
            }}
          >
            {/* Background Track Arc (Muted light gray as in screenshot) */}
            <circle
              cx={sVal / 2}
              cy={sVal / 2}
              r={rad}
              fill="none"
              stroke="currentColor"
              strokeWidth={sWidth}
              className="text-canvas/90 "
            />

            {/* Foreground Indicator Arc (Vibrant color) */}
            <circle
              cx={sVal / 2}
              cy={sVal / 2}
              r={rad}
              fill="none"
              stroke={strokeCol}
              strokeWidth={sWidth}
              strokeDasharray={circ}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-300 ease-out"
            />
          </svg>

          {/* Optional value in center for larger sizes */}
          {determinate && showValueLabel && sVal >= 44 && (
            <span className="absolute text-[11px] font-bold text-fg ">
              {Math.round(val)}%
            </span>
          )}
        </div>

        {txt && (
          <span className="text-xs font-medium text-fg-muted ">
            {txt}
          </span>
        )}
      </div>
    );
  };

  if (!showAllShowcase) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {renderSingleSpinner(color, typeof size === 'string' ? size : 'md', value, label)}
      </div>
    );
  }

  // Showcase Mode: Colors & Sizes Grid
  return (
    <div className={`flex flex-col items-center gap-8 p-8 bg-surface rounded-3xl border border-line/90 shadow-sm max-w-lg ${className}`}>
      {/* 1. Main Hero Spinner (Birebir görseldeki gibi ortalanmış) */}
      <div className="flex flex-col items-center gap-3">
        <span className="text-xs font-semibold text-fg-subtle">
          Varsayılan Hero Spinner (Görseldeki Gibi)
        </span>
        <div className="p-8 bg-surface-muted/50 rounded-2xl w-full flex justify-center">
          {renderSingleSpinner('primary', 'md')}
        </div>
      </div>

      {/* 2. Color Palette Row */}
      <div className="space-y-3 w-full text-center">
        <span className="text-xs font-semibold text-fg-subtle">
          Renk Temaları (HeroUI Paleti)
        </span>
        <div className="flex items-center justify-center gap-6 pt-2">
          {renderSingleSpinner('primary', 'md', undefined, 'Primary')}
          {renderSingleSpinner('secondary', 'md', undefined, 'Secondary')}
          {renderSingleSpinner('success', 'md', undefined, 'Success')}
          {renderSingleSpinner('warning', 'md', undefined, 'Warning')}
          {renderSingleSpinner('danger', 'md', undefined, 'Danger')}
        </div>
      </div>

      {/* 3. Sizes & Determinate Row */}
      <div className="space-y-3 w-full text-center pt-2 border-t border-line ">
        <span className="text-xs font-semibold text-fg-subtle">
          Boyutlar & İlerlemeli (Determinate) Mod
        </span>
        <div className="flex items-center justify-center gap-8 pt-2">
          {renderSingleSpinner('primary', 'sm', undefined, 'sm (24px)')}
          {renderSingleSpinner('primary', 'md', undefined, 'md (44px)')}
          {renderSingleSpinner('primary', 'lg', undefined, 'lg (64px)')}
          {renderSingleSpinner('primary', 'lg', 72, '72%')}
        </div>
      </div>
    </div>
  );
};

