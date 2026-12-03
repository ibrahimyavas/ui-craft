// Ported from MyUILibrary (DualRangeSlider) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect, useCallback } from "react";

export interface DualRangeSliderProps {
  min?: number;
  max?: number;
  step?: number;
  initialMin?: number;
  initialMax?: number;
  currencyPrefix?: string;
  currencySuffix?: string;
  onChange?: (values: { min: number; max: number }) => void;
  showDotGrid?: boolean;
  className?: string;
}

export const DualRangeSlider: React.FC<DualRangeSliderProps> = ({
  min = 0,
  max = 1000,
  step = 10,
  initialMin = 150,
  initialMax = 750,
  currencyPrefix = '$',
  currencySuffix = '',
  onChange,
  showDotGrid = false,
  className = '',
}) => {
  const [minVal, setMinVal] = useState<number>(initialMin);
  const [maxVal, setMaxVal] = useState<number>(initialMax);
  const minValRef = useRef<HTMLInputElement>(null);
  const maxValRef = useRef<HTMLInputElement>(null);
  const rangeRef = useRef<HTMLDivElement>(null);

  // Convert value to percentage
  const getPercent = useCallback(
    (value: number) => Math.round(((value - min) / (max - min)) * 100),
    [min, max]
  );

  // Set width of the range to decrease from the left side
  useEffect(() => {
    if (maxValRef.current) {
      const minPercent = getPercent(minVal);
      const maxPercent = getPercent(+maxValRef.current.value);

      if (rangeRef.current) {
        rangeRef.current.style.left = `${minPercent}%`;
        rangeRef.current.style.width = `${maxPercent - minPercent}%`;
      }
    }
  }, [minVal, getPercent]);

  // Set width of the range to decrease from the right side
  useEffect(() => {
    if (minValRef.current) {
      const minPercent = getPercent(+minValRef.current.value);
      const maxPercent = getPercent(maxVal);

      if (rangeRef.current) {
        rangeRef.current.style.width = `${maxPercent - minPercent}%`;
      }
    }
  }, [maxVal, getPercent]);

  const handleMinChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(+event.target.value, maxVal - step);
    setMinVal(value);
    onChange?.({ min: value, max: maxVal });
  };

  const handleMaxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(+event.target.value, minVal + step);
    setMaxVal(value);
    onChange?.({ min: minVal, max: value });
  };

  const minPercent = getPercent(minVal);
  const maxPercent = getPercent(maxVal);

  return (
    <div
      className={`relative w-full max-w-md p-6 sm:p-8 rounded-3xl bg-surface border border-line/90 shadow-sm select-none ${
        showDotGrid ? 'relative overflow-hidden' : ''
      } ${className}`}
      style={
        showDotGrid
          ? {
              backgroundImage: 'radial-gradient(circle, rgba(148, 163, 184, 0.25) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }
          : undefined
      }
    >
      <div className="space-y-6">
        {/* Slider Title & Summary */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-fg uppercase tracking-wider">
            Fiyat Aralığı (Price Range)
          </span>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-canvas-subtle text-fg border border-line ">
            {currencyPrefix}{minVal}{currencySuffix} – {currencyPrefix}{maxVal}{currencySuffix}
          </span>
        </div>

        {/* The Dual Slider Component Canvas */}
        <div className="relative pt-8 pb-4">
          {/* Floating Tooltips (Görseldeki Siyah Değer Kapsülleri) */}
          <div
            className="absolute -top-1 -translate-x-1/2 z-20 pointer-events-none transition-all"
            style={{ left: `${minPercent}%` }}
          >
            <div className="px-2.5 py-1 rounded-lg bg-black text-white text-[11px] font-mono font-bold shadow-md shadow-black/30">
              {currencyPrefix}{minVal}{currencySuffix}
            </div>
          </div>

          <div
            className="absolute -top-1 -translate-x-1/2 z-20 pointer-events-none transition-all"
            style={{ left: `${maxPercent}%` }}
          >
            <div className="px-2.5 py-1 rounded-lg bg-black text-white text-[11px] font-mono font-bold shadow-md shadow-black/30">
              {currencyPrefix}{maxVal}{currencySuffix}
            </div>
          </div>

          {/* Native Hidden Range Inputs Overlaid */}
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={minVal}
            ref={minValRef}
            onChange={handleMinChange}
            className="thumb-range pointer-events-none absolute z-30 h-0 w-full appearance-none outline-none"
            style={{
              zIndex: minVal > max - 100 ? 50 : 30,
            }}
          />

          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={maxVal}
            ref={maxValRef}
            onChange={handleMaxChange}
            className="thumb-range pointer-events-none absolute z-40 h-0 w-full appearance-none outline-none"
          />

          {/* Slider Background Track */}
          <div className="relative h-1.5 w-full rounded-full bg-line ">
            {/* Active Range Line (Görseldeki İki Düğme Arasındaki Siyah Şerit) */}
            <div
              ref={rangeRef}
              className="absolute h-full rounded-full bg-fg transition-all"
            />
          </div>

          {/* Visual Custom Thumbs (Görseldeki Siyah Çerçeveli Beyaz Daireler) */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-surface border-2 border-fg shadow-md pointer-events-none z-20 transition-transform hover:scale-110"
            style={{ left: `${minPercent}%` }}
          />

          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-surface border-2 border-fg shadow-md pointer-events-none z-20 transition-transform hover:scale-110"
            style={{ left: `${maxPercent}%` }}
          />
        </div>

        {/* Min & Max Range Labels at Bottom */}
        <div className="flex items-center justify-between text-[11px] font-mono text-fg-subtle">
          <span>{currencyPrefix}{min}{currencySuffix}</span>
          <span>{currencyPrefix}{max}{currencySuffix}</span>
        </div>
      </div>

      <style>{`
        .thumb-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          pointer-events: auto;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          cursor: pointer;
          opacity: 0;
        }
        .thumb-range::-moz-range-thumb {
          pointer-events: auto;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          cursor: pointer;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

