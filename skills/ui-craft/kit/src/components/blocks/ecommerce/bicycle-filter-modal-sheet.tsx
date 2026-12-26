// Ported from MyUILibrary (BicycleFilterModalSheet) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { X } from "@/lib/icons";

export interface BicycleFilterState {
  discipline: string;
  frameSizes: string[];
  minPrice: number;
  maxPrice: number;
  condition: string;
}

export interface BicycleFilterModalSheetProps {
  modalTitle?: string;
  categorySubtitle?: string;
  resultsCount?: number;
  onApplyFilters?: (filters: BicycleFilterState) => void;
  onReset?: () => void;
  onClose?: () => void;
  className?: string;
}

export const DISCIPLINES = ['All', 'Road', 'Gravel', 'Mountain', 'City'];

export const FRAME_SIZES = [
  { size: '48 cm', count: 0 },
  { size: '51 cm', count: 5 },
  { size: '54 cm', count: 6 },
  { size: '56 cm', count: 5 },
  { size: '58 cm', count: 2 },
];

export const BicycleFilterModalSheet: React.FC<BicycleFilterModalSheetProps> = ({
  modalTitle = 'Filters',
  categorySubtitle = 'Second-hand bikes',
  resultsCount = 18,
  onApplyFilters,
  onReset,
  onClose,
  className = '',
}) => {
  const [selectedDiscipline, setSelectedDiscipline] = useState('All');
  const [selectedSizes, setSelectedSizes] = useState<string[]>(['51 cm', '54 cm']);
  const [priceRange, setPriceRange] = useState<[number, number]>([400, 3500]);
  const [condition, setCondition] = useState('All');

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleClearAll = () => {
    setSelectedDiscipline('All');
    setSelectedSizes([]);
    setPriceRange([400, 3500]);
    setCondition('All');
    onReset?.();
  };

  const handleApply = () => {
    onApplyFilters?.({
      discipline: selectedDiscipline,
      frameSizes: selectedSizes,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      condition,
    });
  };

  return (
    <div
      className={`w-full max-w-md mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/10 p-6 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex items-start justify-between text-left pb-4 border-b border-surface/5">
        <div className="space-y-0.5">
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {modalTitle}
          </h3>
          <p className="text-xs text-fg-subtle">
            {categorySubtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleClearAll}
            className="text-xs text-fg-subtle hover:text-white transition-colors cursor-pointer"
          >
            Clear all
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-lg bg-[#141620] hover:bg-[#1C1F2C] border border-surface/5 flex items-center justify-center text-fg-subtle hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ================= FILTER SECTIONS ================= */}
      <div className="space-y-6 text-left text-xs">
        {/* Section 1: Discipline */}
        <div className="space-y-2.5">
          <label className="font-semibold text-white tracking-tight">Discipline</label>
          <div className="flex flex-wrap items-center bg-[#10121A] p-1 rounded-2xl border border-surface/5 gap-1">
            {DISCIPLINES.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setSelectedDiscipline(d)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  selectedDiscipline === d
                    ? 'bg-[#181B26] text-white font-bold shadow-xs'
                    : 'text-fg-subtle hover:text-white'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Section 2: Frame size */}
        <div className="space-y-2.5">
          <label className="font-semibold text-white tracking-tight">Frame size</label>
          <div className="space-y-2 pt-1">
            {FRAME_SIZES.map((fs) => (
              <label
                key={fs.size}
                onClick={() => toggleSize(fs.size)}
                className="flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={selectedSizes.includes(fs.size)}
                    onChange={() => {}}
                    className="rounded border-surface/20 bg-transparent text-white focus:ring-0 cursor-pointer"
                  />
                  <span className="text-fg-subtle group-hover:text-white transition-colors">
                    {fs.size}
                  </span>
                </div>
                <span className="text-fg-body font-mono text-[11px]">{fs.count}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Section 3: Price */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="font-semibold text-white tracking-tight">Price</label>
            <span className="font-mono text-xs text-fg-subtle">
              ${priceRange[0].toLocaleString()} – ${priceRange[1].toLocaleString()}
            </span>
          </div>

          {/* Dual Range Track Mock */}
          <div className="py-2">
            <div className="relative w-full h-1 bg-inverse rounded-full flex items-center">
              <div className="absolute left-0 right-0 h-1 bg-surface rounded-full" />
              <div className="absolute left-0 w-3.5 h-3.5 rounded-full bg-surface border-2 border-black -translate-x-1 cursor-grab shadow-sm" />
              <div className="absolute right-0 w-3.5 h-3.5 rounded-full bg-surface border-2 border-black translate-x-1 cursor-grab shadow-sm" />
            </div>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM ACTION FOOTER ================= */}
      <div className="flex items-center justify-between pt-4 border-t border-surface/5">
        <button
          type="button"
          onClick={handleClearAll}
          className="px-3 py-2 text-xs font-semibold text-fg-subtle hover:text-white transition-colors cursor-pointer"
        >
          Reset
        </button>

        <button
          type="button"
          onClick={handleApply}
          className="px-6 py-2.5 rounded-xl bg-surface hover:bg-line text-fg text-xs font-bold transition-all cursor-pointer shadow-md shadow-white/5 active:scale-95"
        >
          Show {resultsCount} results
        </button>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const ProductFilterModalSheet = BicycleFilterModalSheet;
export const MarketplaceFilterDialog = BicycleFilterModalSheet;
export const SecondHandBikesFilterPanel = BicycleFilterModalSheet;

