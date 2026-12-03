// Ported from MyUILibrary (TimeSlotDurationPickerModal) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { MoreHorizontal, Info, ChevronDown, Check } from "@/lib/icons";

export type DurationOption = 
  | '15 min' 
  | '30 min' 
  | '45 min' 
  | '1 hour' 
  | '90 min' 
  | '2 hours' 
  | '3 hours' 
  | 'Half day' 
  | 'Full day' 
  | 'Custom';

export interface TimeSlotDurationPickerModalProps {
  personName?: string;
  personRole?: string;
  personInitials?: string;
  initialStartTime?: string; // e.g. "09:00"
  initialDuration?: DurationOption; // e.g. "1 hour"
  onApply?: (data: { startTime: string; endTime: string; duration: DurationOption }) => void;
  onCancel?: () => void;
  className?: string;
}

export const DURATION_OPTIONS: DurationOption[] = [
  '15 min',
  '30 min',
  '45 min',
  '1 hour',
  '90 min',
  '2 hours',
  '3 hours',
  'Half day',
  'Full day',
  'Custom',
];

export const TIME_OPTIONS = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30', '18:00',
];

// Helper to calculate end time based on start time and duration
function calculateEndTime(startTime: string, duration: DurationOption): string {
  const [hoursStr, minsStr] = startTime.split(':');
  let totalMins = parseInt(hoursStr, 10) * 60 + parseInt(minsStr, 10);

  switch (duration) {
    case '15 min':
      totalMins += 15;
      break;
    case '30 min':
      totalMins += 30;
      break;
    case '45 min':
      totalMins += 45;
      break;
    case '1 hour':
      totalMins += 60;
      break;
    case '90 min':
      totalMins += 90;
      break;
    case '2 hours':
      totalMins += 120;
      break;
    case '3 hours':
      totalMins += 180;
      break;
    case 'Half day':
      totalMins += 240;
      break;
    case 'Full day':
      totalMins += 480;
      break;
    case 'Custom':
    default:
      totalMins += 60;
      break;
  }

  const endH = Math.floor(totalMins / 60) % 24;
  const endM = totalMins % 60;
  return `${endH.toString().padStart(2, '0')}:${endM.toString().padStart(2, '0')}`;
}

export const TimeSlotDurationPickerModal: React.FC<TimeSlotDurationPickerModalProps> = ({
  personName = 'Anna Neary',
  personRole = 'Head of Operations',
  personInitials = 'AN',
  initialStartTime = '09:00',
  initialDuration = '1 hour',
  onApply,
  onCancel,
  className = '',
}) => {
  const [startTime, setStartTime] = useState(initialStartTime);
  const [selectedDuration, setSelectedDuration] = useState<DurationOption>(initialDuration);
  const [endTime, setEndTime] = useState(() => calculateEndTime(initialStartTime, initialDuration));
  const [applied, setApplied] = useState(false);

  const handleDurationSelect = (dur: DurationOption) => {
    setSelectedDuration(dur);
    setEndTime(calculateEndTime(startTime, dur));
  };

  const handleStartTimeChange = (newStart: string) => {
    setStartTime(newStart);
    setEndTime(calculateEndTime(newStart, selectedDuration));
  };

  const handleApply = () => {
    setApplied(true);
    onApply?.({
      startTime,
      endTime,
      duration: selectedDuration,
    });
    setTimeout(() => setApplied(false), 2000);
  };

  return (
    <div
      className={`w-full max-w-[540px] mx-auto rounded-3xl bg-[#14161B] text-white p-5 sm:p-6 border border-surface/5 shadow-2xl select-none transition-all ${className}`}
    >
      {/* ================= TOP HEADER ROW ================= */}
      <div className="flex items-center justify-between pb-5">
        <div className="flex items-center gap-3">
          {/* Circular Monogram Avatar */}
          <div className="w-10 h-10 rounded-full bg-[#1F2128] border border-surface/10 flex items-center justify-center font-semibold text-xs text-white tracking-wider">
            {personInitials}
          </div>

          <div className="text-left">
            <h3 className="text-sm sm:text-[15px] font-bold text-white tracking-tight leading-snug">
              {personName}
            </h3>
            <p className="text-xs text-fg-subtle font-normal">
              {personRole}
            </p>
          </div>
        </div>

        {/* More Options Button */}
        <button
          type="button"
          aria-label="More options"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-fg-muted hover:text-fg-subtle hover:bg-surface/5 transition-colors cursor-pointer"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* ================= INSET FORM PANEL ================= */}
      <div className="rounded-2xl bg-[#0C0D11] border border-surface/5 p-4 sm:p-5 space-y-4 text-left">
        {/* START & END DROPDOWNS */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {/* START */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-fg-subtle tracking-wider uppercase block">
              START
            </label>
            <div className="relative">
              <select
                value={startTime}
                onChange={(e) => handleStartTimeChange(e.target.value)}
                className="w-full appearance-none bg-[#171922] hover:bg-[#1C1F2B] border border-surface/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-mono font-medium text-white focus:outline-none focus:ring-1 focus:ring-surface/30 transition-all cursor-pointer"
              >
                {TIME_OPTIONS.map((time) => (
                  <option key={time} value={time} className="bg-[#171922] text-white">
                    {time}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-fg-subtle absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* END */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-fg-subtle tracking-wider uppercase block">
              END
            </label>
            <div className="relative">
              <select
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full appearance-none bg-[#171922] hover:bg-[#1C1F2B] border border-surface/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-mono font-medium text-white focus:outline-none focus:ring-1 focus:ring-surface/30 transition-all cursor-pointer"
              >
                {TIME_OPTIONS.map((time) => (
                  <option key={time} value={time} className="bg-[#171922] text-white">
                    {time}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-fg-subtle absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* DURATION SELECTOR BUTTONS */}
        <div className="space-y-2 pt-1">
          <label className="text-[11px] font-bold text-fg-subtle tracking-wider uppercase block">
            DURATION
          </label>

          {/* Row 1: 15 min, 30 min, 45 min, 1 hour, 90 min, 2 hours */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {DURATION_OPTIONS.slice(0, 6).map((dur) => {
              const isSelected = selectedDuration === dur;
              return (
                <button
                  key={dur}
                  type="button"
                  onClick={() => handleDurationSelect(dur)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#2B2E3C] text-white ring-1 ring-surface/20 font-semibold shadow-xs'
                      : 'bg-[#171922] hover:bg-[#1F2230] text-fg-subtle border border-surface/5'
                  }`}
                >
                  {dur}
                </button>
              );
            })}
          </div>

          {/* Row 2: 3 hours, Half day, Full day, Custom */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
            {DURATION_OPTIONS.slice(6).map((dur) => {
              const isSelected = selectedDuration === dur;
              return (
                <button
                  key={dur}
                  type="button"
                  onClick={() => handleDurationSelect(dur)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#2B2E3C] text-white ring-1 ring-surface/20 font-semibold shadow-xs'
                      : 'bg-[#171922] hover:bg-[#1F2230] text-fg-subtle border border-surface/5'
                  }`}
                >
                  {dur}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= FOOTER ACTIONS ROW ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-5">
        {/* Left helper info */}
        <div className="flex items-center gap-1.5 text-xs text-fg-subtle">
          <Info className="w-3.5 h-3.5 text-fg-muted shrink-0" />
          <span>
            Blocks <strong className="text-white font-semibold">{selectedDuration}</strong> on the shared calendar
          </span>
        </div>

        {/* Right Cancel and Apply buttons */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl bg-transparent hover:bg-surface/5 text-xs font-medium text-fg-subtle hover:text-white transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleApply}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              applied
                ? 'bg-emerald-400 text-fg shadow-lg shadow-emerald-500/20'
                : 'bg-surface text-fg hover:bg-line active:scale-95 shadow-md shadow-white/5'
            }`}
          >
            {applied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Applied
              </>
            ) : (
              'Apply'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const MeetingDurationScheduler = TimeSlotDurationPickerModal;
export const TimeRangeDurationPicker = TimeSlotDurationPickerModal;
export const SharedCalendarSlotModal = TimeSlotDurationPickerModal;

