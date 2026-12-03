// Ported from MyUILibrary (WeeklyTimeGridCalendar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "@/lib/icons";

export interface WeeklyCalendarEvent {
  id: string;
  title: string;
  timeLabel: string; // e.g. "10:00 am"
  dayIndex: number; // 0: Mon, 1: Tue, 2: Wed, 3: Thu, 4: Fri
  startHour: number; // e.g. 9.5 for 9:30 am
  durationHours: number; // e.g. 1.25 for 1 hour 15 min
  hasHandleDot?: boolean;
}

export interface WeeklyTimeGridCalendarProps {
  dateRangeTitle?: string; // e.g. "8 – 12 June 2026"
  activeDayNumber?: number; // default 10 (Wednesday)
  initialEvents?: WeeklyCalendarEvent[];
  onEventClick?: (event: WeeklyCalendarEvent) => void;
  onNewEvent?: () => void;
  className?: string;
}

export const DAYS_OF_WEEK = [
  { label: 'MON', date: 8, index: 0 },
  { label: 'TUE', date: 9, index: 1 },
  { label: 'WED', date: 10, index: 2, isToday: true },
  { label: 'THU', date: 11, index: 3 },
  { label: 'FRI', date: 12, index: 4 },
];

export const TIME_SLOTS = [
  { hour: 8, label: '8 am' },
  { hour: 9, label: '9 am' },
  { hour: 10, label: '10 am' },
  { hour: 11, label: '11 am' },
  { hour: 12, label: '12 pm' },
  { hour: 13, label: '1 pm' },
  { hour: 14, label: '2 pm' },
  { hour: 15, label: '3 pm' },
  { hour: 16, label: '4 pm' },
  { hour: 17, label: '5 pm' },
];

export const DEFAULT_WEEKLY_EVENTS: WeeklyCalendarEvent[] = [
  // Monday
  { id: 'we1', title: 'Standup', timeLabel: '9:00 am', dayIndex: 0, startHour: 9, durationHours: 0.8 },
  { id: 'we2', title: 'Roadmap shaping', timeLabel: '11:00 am', dayIndex: 0, startHour: 11, durationHours: 1.5 },

  // Tuesday
  { id: 'we3', title: '1:1 · Nadia', timeLabel: '10:00 am', dayIndex: 1, startHour: 10, durationHours: 1.0 },
  { id: 'we4', title: 'Vendor call', timeLabel: '10:30 am', dayIndex: 1, startHour: 10.5, durationHours: 1.0 },
  { id: 'we5', title: 'Design critique', timeLabel: '2:00 pm', dayIndex: 1, startHour: 14, durationHours: 1.5 },

  // Wednesday (Day 10)
  { id: 'we6', title: 'Mobile QA handoff', timeLabel: '9:30 am', dayIndex: 2, startHour: 9.5, durationHours: 1.25, hasHandleDot: true },
  { id: 'we7', title: 'All-hands', timeLabel: '1:00 pm', dayIndex: 2, startHour: 13, durationHours: 1.0 },

  // Thursday
  { id: 'we8', title: 'Hiring panel', timeLabel: '11:00 am', dayIndex: 3, startHour: 11, durationHours: 1.0 },
  { id: 'we9', title: 'Platform retro', timeLabel: '3:00 pm', dayIndex: 3, startHour: 15, durationHours: 1.0 },

  // Friday
  { id: 'we10', title: 'Focus block', timeLabel: '9:00 am', dayIndex: 4, startHour: 9, durationHours: 2.5 },
  { id: 'we11', title: 'Customer demo', timeLabel: '2:00 pm', dayIndex: 4, startHour: 14, durationHours: 1.0 },
];

export const WeeklyTimeGridCalendar: React.FC<WeeklyTimeGridCalendarProps> = ({
  dateRangeTitle = '8 – 12 June 2026',
  activeDayNumber = 10,
  initialEvents = DEFAULT_WEEKLY_EVENTS,
  onEventClick,
  onNewEvent,
  className = '',
}) => {
  const [viewMode, setViewMode] = useState<'Day' | 'Week'>('Week');
  const [events] = useState<WeeklyCalendarEvent[]>(initialEvents);

  const HOUR_HEIGHT = 58; // pixels per hour row
  const START_HOUR = 8; // 8 am is the base

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-white p-5 sm:p-7 select-none border border-surface/5 shadow-2xl ${className}`}
    >
      {/* ================= TOP NAVIGATION BAR ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-surface/5">
        <div className="flex items-center gap-3 self-start sm:self-auto">
          {/* Nav arrows */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="w-7 h-7 rounded-lg flex items-center justify-center text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
              aria-label="Previous week"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="w-7 h-7 rounded-lg flex items-center justify-center text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
              aria-label="Next week"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Today Button */}
          <button
            type="button"
            className="px-3 py-1 rounded-xl bg-[#14161E] hover:bg-[#1B1E29] border border-surface/10 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
          >
            Today
          </button>

          {/* Date range headline */}
          <span className="text-xs sm:text-sm font-bold text-white tracking-tight pl-1">
            {dateRangeTitle}
          </span>
        </div>

        {/* View Toggle & New Button */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Day / Week Toggle Pill */}
          <div className="flex items-center bg-[#101217] p-1 rounded-xl border border-surface/10">
            <button
              type="button"
              onClick={() => setViewMode('Day')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'Day'
                  ? 'bg-[#222533] text-white font-bold shadow-xs'
                  : 'text-fg-subtle hover:text-white'
              }`}
            >
              Day
            </button>
            <button
              type="button"
              onClick={() => setViewMode('Week')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'Week'
                  ? 'bg-[#222533] text-white font-bold shadow-xs'
                  : 'text-fg-subtle hover:text-white'
              }`}
            >
              Week
            </button>
          </div>

          {/* + New Button */}
          <button
            type="button"
            onClick={onNewEvent}
            className="px-3.5 py-1.5 rounded-xl bg-surface text-fg hover:bg-line text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-md shadow-white/5 active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" />
            New
          </button>
        </div>
      </div>

      {/* ================= CALENDAR GRID CONTAINER ================= */}
      <div className="overflow-x-auto">
        <div className="min-w-[700px]">
          {/* Day Column Headers */}
          <div className="grid grid-cols-12 border-b border-surface/5 py-3 text-left">
            {/* Empty space for time column */}
            <div className="col-span-1" />

            {/* 5 Day Headers (Col span ~2.2 each across remaining 11 cols) */}
            <div className="col-span-11 grid grid-cols-5 text-center">
              {DAYS_OF_WEEK.map((d) => {
                const isSelected = d.date === activeDayNumber;
                return (
                  <div key={d.label} className="flex items-center justify-center gap-1.5 text-xs">
                    <span className="font-mono text-[11px] font-bold text-fg-subtle">
                      {d.label}
                    </span>
                    {isSelected ? (
                      <span className="w-6 h-6 rounded-full bg-surface text-fg font-bold font-mono text-xs flex items-center justify-center shadow-md shadow-white/10">
                        {d.date}
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-fg-subtle font-semibold">
                        {d.date}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Time Rows & Event Placement Area */}
          <div className="relative grid grid-cols-12">
            {/* Time labels column */}
            <div className="col-span-1 flex flex-col text-right pr-3 text-[11px] font-mono text-fg-muted select-none">
              {TIME_SLOTS.map((slot) => (
                <div
                  key={slot.label}
                  style={{ height: `${HOUR_HEIGHT}px` }}
                  className="pt-1 leading-none"
                >
                  {slot.label}
                </div>
              ))}
            </div>

            {/* 5 Days Grid Columns */}
            <div className="col-span-11 grid grid-cols-5 relative border-l border-surface/5">
              {/* Background horizontal hour lines */}
              <div className="absolute inset-0 pointer-events-none">
                {TIME_SLOTS.map((_slot, idx) => (
                  <div
                    key={idx}
                    style={{ top: `${idx * HOUR_HEIGHT}px` }}
                    className="absolute w-full border-t border-surface/[0.04]"
                  />
                ))}
              </div>

              {/* Vertical day divider columns */}
              {[0, 1, 2, 3, 4].map((dayIdx) => (
                <div
                  key={dayIdx}
                  className="relative border-r border-surface/5 h-[580px]"
                >
                  {/* Events in this day */}
                  {events
                    .filter((ev) => ev.dayIndex === dayIdx)
                    .map((ev) => {
                      const topOffset = (ev.startHour - START_HOUR) * HOUR_HEIGHT;
                      const eventHeight = ev.durationHours * HOUR_HEIGHT - 6;

                      return (
                        <div
                          key={ev.id}
                          onClick={() => onEventClick?.(ev)}
                          style={{
                            top: `${topOffset}px`,
                            height: `${eventHeight}px`,
                          }}
                          className="absolute inset-x-1.5 rounded-xl bg-[#14161F] hover:bg-[#1A1D29] border border-surface/10 hover:border-surface/25 p-2 sm:p-2.5 text-left cursor-pointer transition-all duration-200 hover:shadow-lg shadow-black/40 flex flex-col justify-start group"
                        >
                          {/* Title row */}
                          <div className="flex items-center gap-1.5">
                            {ev.hasHandleDot && (
                              <span className="w-1.5 h-1.5 rounded-full bg-surface ring-2 ring-surface/30" />
                            )}
                            <span className="text-xs font-semibold text-white tracking-tight leading-tight group-hover:text-blue-200">
                              {ev.title}
                            </span>
                          </div>

                          {/* Time label */}
                          <span className="text-[10px] font-mono text-fg-subtle pt-0.5">
                            {ev.timeLabel}
                          </span>
                        </div>
                      );
                    })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM CAPTION ================= */}
      <div className="pt-5 border-t border-surface/5 text-left">
        <p className="text-[11px] text-fg-muted font-sans">
          Drag on the grid to block out time. Drag an event to move it, or its bottom edge to resize.
        </p>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const WeeklyScheduleTimeGrid = WeeklyTimeGridCalendar;
export const CalendarWeekView = WeeklyTimeGridCalendar;
export const InteractiveWeekScheduler = WeeklyTimeGridCalendar;
