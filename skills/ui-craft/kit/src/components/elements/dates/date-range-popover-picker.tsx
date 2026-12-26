// Ported from MyUILibrary (DateRangePopoverPicker) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  ChevronDown } from "@/lib/icons";

export interface DateRangeValue {
  startDate: number | null;
  endDate: number | null;
  startMonth?: string;
  startYear?: number;
  endMonth?: string;
  endYear?: number;
}

export interface DateRangePopoverPickerProps {
  initialRange?: DateRangeValue;
  onApply?: (range: DateRangeValue) => void;
  onClear?: () => void;
  className?: string;
  standalone?: boolean;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const YEARS = [2023, 2024, 2025, 2026, 2027, 2028];

export const DateRangePopoverPicker: React.FC<DateRangePopoverPickerProps> = ({
  initialRange = {
    startDate: 1,
    endDate: 11,
    startMonth: 'September',
    startYear: 2025,
    endMonth: 'September',
    endYear: 2025,
  },
  onApply,
  onClear,
  className = '',
  standalone = false,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(standalone);
  const [selectedMonth, setSelectedMonth] = useState<string>('September');
  const [selectedYear, setSelectedYear] = useState<number>(2025);
  const [range, setRange] = useState<DateRangeValue>(initialRange);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click if popover mode
  useEffect(() => {
    if (standalone) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [standalone]);

  // Days in September 2025 (Starts Monday Sep 1st, 30 days)
  const prevMonthTrailing = [31];
  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
  const nextMonthLeading = [1, 2, 3, 4];
  const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  const handleDateClick = (day: number) => {
    if (!range.startDate || (range.startDate && range.endDate)) {
      setRange({
        startDate: day,
        endDate: null,
        startMonth: selectedMonth,
        startYear: selectedYear,
      });
    } else if (range.startDate && !range.endDate) {
      if (day < range.startDate) {
        setRange({
          startDate: day,
          endDate: range.startDate,
          startMonth: selectedMonth,
          startYear: selectedYear,
          endMonth: selectedMonth,
          endYear: selectedYear,
        });
      } else {
        setRange({
          ...range,
          endDate: day,
          endMonth: selectedMonth,
          endYear: selectedYear,
        });
      }
    }
  };

  const handleClear = () => {
    setRange({ startDate: null, endDate: null });
    onClear?.();
  };

  const handleApply = () => {
    onApply?.(range);
    if (!standalone) setIsOpen(false);
  };

  const isStart = (d: number) => range.startDate === d;
  const isEnd = (d: number) => range.endDate === d;
  const isInRange = (d: number) =>
    range.startDate !== null &&
    range.endDate !== null &&
    d > range.startDate &&
    d < range.endDate;

  const formatTriggerLabel = () => {
    if (!range.startDate) return 'Select date range...';
    if (!range.endDate) return `${selectedMonth} ${range.startDate}st, ${selectedYear} - Select end...`;
    return `${selectedMonth} ${range.startDate}st, ${selectedYear} - ${selectedMonth} ${range.endDate}th, ${selectedYear}`;
  };

  return (
    <div ref={containerRef} className={`relative inline-block text-left select-none ${className}`}>
      {/* 1. TRIGGER CAPSULE INPUT (Görseldeki Üst Input) */}
      {!standalone && (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl border border-line bg-surface text-fg text-xs font-semibold shadow-xs hover:border-line-strong transition-all cursor-pointer min-w-[260px] justify-between"
        >
          <div className="flex items-center gap-2 truncate">
            <CalendarIcon className="w-3.5 h-3.5 text-fg-subtle shrink-0" />
            <span className="truncate">{formatTriggerLabel()}</span>
          </div>
          <ChevronDown
            className={`w-3.5 h-3.5 text-fg-subtle transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      )}

      {/* 2. CALENDAR POPOVER PANEL */}
      {(isOpen || standalone) && (
        <div
          className={`${
            standalone
              ? 'w-full max-w-[340px] mx-auto'
              : 'absolute top-full left-0 mt-2 z-50 w-[340px]'
          } bg-surface border border-line rounded-3xl p-4 shadow-2xl space-y-4 animate-slide-up`}
        >
          {/* Year & Month Dropdown Selectors Row (Görseldeki [2025 ⌄] [September ⌄]) */}
          <div className="flex items-center gap-2">
            {/* Year Selector */}
            <div className="relative flex-1">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="w-full appearance-none px-3 py-1.5 rounded-xl border border-line bg-surface-muted/70 text-xs font-bold text-fg focus:outline-none focus:ring-1 focus:ring-line-strong cursor-pointer"
              >
                {YEARS.map((y) => (
                  <option key={y} value={y} className="bg-surface ">
                    {y}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3 h-3 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Month Selector */}
            <div className="relative flex-1">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full appearance-none px-3 py-1.5 rounded-xl border border-line bg-surface-muted/70 text-xs font-bold text-fg focus:outline-none focus:ring-1 focus:ring-line-strong cursor-pointer"
              >
                {MONTH_NAMES.map((m) => (
                  <option key={m} value={m} className="bg-surface ">
                    {m}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3 h-3 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Calendar Month Navigation Header */}
          <div className="border border-line rounded-2xl p-3 bg-surface-muted/40 space-y-3">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {}}
                className="p-1 rounded-full text-fg-subtle hover:text-fg hover:bg-canvas-subtle transition-colors"
                title="Önceki Ay"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              <span className="text-xs font-bold text-fg ">
                {selectedMonth} {selectedYear}
              </span>

              <button
                type="button"
                onClick={() => {}}
                className="p-1 rounded-full text-fg-subtle hover:text-fg hover:bg-canvas-subtle transition-colors"
                title="Sonraki Ay"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Days of Week Header */}
            <div className="grid grid-cols-7 gap-1 text-center">
              {daysOfWeek.map((day) => (
                <span
                  key={day}
                  className="text-[10px] font-semibold text-fg-subtle py-0.5"
                >
                  {day}
                </span>
              ))}
            </div>

            {/* Days Grid with Range Track & Dark Caps */}
            <div className="grid grid-cols-7 gap-y-1 text-center text-xs font-medium">
              {/* Trailing Days from Previous Month */}
              {prevMonthTrailing.map((d) => (
                <div
                  key={`prev-${d}`}
                  className="h-7 flex items-center justify-center text-fg-subtle "
                >
                  {d}
                </div>
              ))}

              {/* Current Month Days */}
              {daysInMonth.map((d) => {
                const start = isStart(d);
                const end = isEnd(d);
                const inRange = isInRange(d);
                const hasDotIndicator = d === 27; // Görseldeki 27 altındaki nokta

                return (
                  <div
                    key={`day-${d}`}
                    onClick={() => handleDateClick(d)}
                    className={`h-7 flex flex-col items-center justify-center relative cursor-pointer transition-all ${
                      inRange ? 'bg-canvas-subtle text-fg ' : ''
                    } ${
                      start && range.endDate
                        ? 'rounded-l-xl bg-canvas-subtle '
                        : ''
                    } ${
                      end && range.startDate
                        ? 'rounded-r-xl bg-canvas-subtle '
                        : ''
                    }`}
                  >
                    <div
                      className={`w-7 h-7 flex flex-col items-center justify-center rounded-xl transition-all ${
                        start || end
                          ? 'bg-fg text-canvas font-extrabold shadow-sm'
                          : inRange
                          ? 'font-bold'
                          : 'text-fg hover:bg-canvas-subtle '
                      }`}
                    >
                      <span className="leading-none">{d}</span>
                      {hasDotIndicator && !start && !end && (
                        <div className="w-1 h-1 rounded-full bg-fg mt-0.5" />
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Leading Days for Next Month */}
              {nextMonthLeading.map((d) => (
                <div
                  key={`next-${d}`}
                  className="h-7 flex items-center justify-center text-fg-subtle "
                >
                  {d}
                </div>
              ))}
            </div>
          </div>

          {/* Footer Action Buttons (Görseldeki [Clear] ve [Apply]) */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={handleClear}
              className="text-xs font-semibold text-fg-muted hover:text-fg transition-colors px-2 py-1"
            >
              Clear
            </button>

            <button
              type="button"
              onClick={handleApply}
              className="px-4 py-1.5 rounded-xl bg-fg text-canvas text-xs font-bold hover:opacity-90 active:scale-95 transition-all shadow-xs"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

