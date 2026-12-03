// Ported from MyUILibrary (DatePickerCalendar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "@/lib/icons";
import { useKitConfig } from "@/lib/kit-config";

export interface DateRange {
  startDate: number | null;
  endDate: number | null;
}

export interface DatePickerCalendarProps {
  initialRange?: DateRange;
  onChange?: (range: DateRange) => void;
  className?: string;
  showDotGrid?: boolean;
}

export const DatePickerCalendar: React.FC<DatePickerCalendarProps> = ({
  initialRange = { startDate: 4, endDate: 17 },
  onChange,
  className = '',
  showDotGrid = false,
}) => {
  const [currentMonth] = useState('June');
  const [currentYear] = useState(2026);
  const [range, setRange] = useState<DateRange>(initialRange);
  const { getBorderRadiusClass: _getBorderRadiusClass, contrastMode: _contrastMode } = useKitConfig();


  // Days configuration for June 2026 (Starts Monday June 1)
  const prevMonthDays = [31];
  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
  const nextMonthDays = [1, 2, 3, 4];
  const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  const handleDateClick = (day: number) => {
    if (!range.startDate || (range.startDate && range.endDate)) {
      const newRange = { startDate: day, endDate: null };
      setRange(newRange);
      onChange?.(newRange);
    } else if (range.startDate && !range.endDate) {
      let newRange: DateRange;
      if (day < range.startDate) {
        newRange = { startDate: day, endDate: range.startDate };
      } else {
        newRange = { startDate: range.startDate, endDate: day };
      }
      setRange(newRange);
      onChange?.(newRange);
    }
  };

  const isStart = (d: number) => range.startDate === d;
  const isEnd = (d: number) => range.endDate === d;
  const isInRange = (d: number) =>
    range.startDate !== null &&
    range.endDate !== null &&
    d > range.startDate &&
    d < range.endDate;

  const content = (
    <div
      className={`w-full max-w-[280px] bg-surface border border-line/90 rounded-3xl p-5 shadow-2xl select-none ${className}`}
    >
      {/* 1. Header: Prev Month, Month Year Title, Next Month */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={() => {}}
          className="p-1.5 rounded-full text-fg-subtle hover:text-fg hover:bg-canvas-subtle transition-colors"
          title="Önceki Ay"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="text-sm font-bold text-fg ">
          {currentMonth} {currentYear}
        </span>

        <button
          type="button"
          onClick={() => {}}
          className="p-1.5 rounded-full text-fg-subtle hover:text-fg hover:bg-canvas-subtle transition-colors"
          title="Sonraki Ay"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Days of the Week Header */}
      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {daysOfWeek.map((day) => (
          <span
            key={day}
            className="text-[11px] font-semibold text-fg-subtle py-1"
          >
            {day}
          </span>
        ))}
      </div>

      {/* 3. Days Grid */}
      <div className="grid grid-cols-7 gap-y-1 text-center text-xs font-semibold">
        {/* Previous Month trailing days */}
        {prevMonthDays.map((d) => (
          <div
            key={`prev-${d}`}
            className="h-8 flex items-center justify-center text-fg-subtle "
          >
            {d}
          </div>
        ))}

        {/* Current Month Days */}
        {daysInMonth.map((d) => {
          const start = isStart(d);
          const end = isEnd(d);
          const inRange = isInRange(d);

          return (
            <div
              key={`day-${d}`}
              onClick={() => handleDateClick(d)}
              className={`h-8 flex items-center justify-center relative cursor-pointer transition-all ${
                inRange ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300' : ''
              } ${start && range.endDate ? 'rounded-l-full bg-blue-50 dark:bg-blue-950/60' : ''} ${
                end && range.startDate ? 'rounded-r-full bg-blue-50 dark:bg-blue-950/60' : ''
              }`}
            >
              <div
                className={`w-7 h-7 flex items-center justify-center rounded-full transition-all ${
                  start || end
                    ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-500/30'
                    : inRange
                    ? 'font-medium'
                    : 'text-fg hover:bg-canvas-subtle '
                }`}
              >
                {d}
              </div>
            </div>
          );
        })}

        {/* Next Month leading days */}
        {nextMonthDays.map((d) => (
          <div
            key={`next-${d}`}
            className="h-8 flex items-center justify-center text-fg-subtle "
          >
            {d}
          </div>
        ))}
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

