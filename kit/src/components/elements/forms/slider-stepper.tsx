// Ported from MyUILibrary (SliderStepper) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Minus, Plus } from "@/lib/icons";
import { useKitConfig } from "@/lib/kit-config";

export interface SliderStepperProps {
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  defaultValue?: number;
  onChange?: (val: number) => void;
  unit?: string;
  className?: string;
  showDotGrid?: boolean;
}

export const SliderStepper: React.FC<SliderStepperProps> = ({
  min = 0,
  max = 100,
  step = 1,
  value: controlledValue,
  defaultValue = 50,
  onChange,
  unit = '',
  className = '',
  showDotGrid = false,
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const { getBorderRadiusClass, contrastMode } = useKitConfig();

  const currentValue = controlledValue !== undefined ? controlledValue : internalValue;
  const radiusClass = getBorderRadiusClass('card');

  const updateValue = (newVal: number) => {
    const clamped = Math.min(max, Math.max(min, newVal));
    if (controlledValue === undefined) {
      setInternalValue(clamped);
    }
    onChange?.(clamped);
  };

  const handleDecrement = () => {
    updateValue(currentValue - step);
  };

  const handleIncrement = () => {
    updateValue(currentValue + step);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateValue(Number(e.target.value));
  };

  // Calculate filled percentage
  const percentage = ((currentValue - min) / (max - min)) * 100;

  const content = (
    <div className={`w-full max-w-xs space-y-3 select-none ${className}`}>
      {/* 1. TOP STEPPER PILL BOX */}
      <div
        className={`flex items-center justify-between px-4 py-2.5 bg-surface border transition-all ${radiusClass} ${
          contrastMode === 'high'
            ? 'border-2 border-fg text-fg '
            : 'border-line/90 shadow-xs'
        }`}
      >
        {/* Decrement (-) Button */}
        <button
          type="button"
          onClick={handleDecrement}
          disabled={currentValue <= min}
          className="p-1 rounded-lg text-fg-subtle hover:text-fg disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus:outline-none"
          title="Azalt"
        >
          <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>

        {/* Centered Number Display */}
        <div className="flex items-center justify-center font-bold text-sm sm:text-base text-fg font-mono">
          <span>{currentValue}</span>
          {unit && <span className="text-xs text-fg-subtle ml-0.5">{unit}</span>}
        </div>

        {/* Increment (+) Button */}
        <button
          type="button"
          onClick={handleIncrement}
          disabled={currentValue >= max}
          className="p-1 rounded-lg text-fg-subtle hover:text-fg disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus:outline-none"
          title="Artır"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
      </div>

      {/* 2. BOTTOM LINEAR SLIDER BAR & LABELS */}
      <div className="space-y-1 px-1">
        {/* Custom Range Track Container */}
        <div className="relative w-full h-2 flex items-center">
          {/* Custom Dual-tone Track */}
          <div className="absolute inset-0 h-1.5 w-full bg-canvas-subtle rounded-full overflow-hidden">
            <div
              className="h-full bg-fg-subtle rounded-full transition-all duration-75"
              style={{ width: `${percentage}%` }}
            />
          </div>

          {/* Invisible interactive input overlay */}
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={currentValue}
            onChange={handleSliderChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
        </div>

        {/* Min & Max Underneath Labels */}
        <div className="flex items-center justify-between text-[11px] text-fg-subtle font-mono">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>
    </div>
  );

  if (showDotGrid) {
    return (
      <div
        className="w-full flex items-center justify-center p-8 sm:p-12 rounded-3xl border border-line/80 bg-surface "
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(148, 163, 184, 0.25) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      >
        {content}
      </div>
    );
  }

  return content;
};

