// Ported from MyUILibrary (CalendarMiniMonthAgendaView) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ChevronLeft, ChevronRight, ChevronDown, Plus, Clock, MapPin, Video } from "@/lib/icons";

export type EventStatus = 'Upcoming' | 'Confirmed' | 'Tentative';

export interface CalendarAgendaEvent {
  id: string;
  title: string;
  status: EventStatus;
  avatars: string[]; // e.g. ["RS", "MI", "TA"]
  time: string; // e.g. "2:30 pm"
  location: string; // e.g. "Remote", "Main hall", "Video call", "Room 4B"
  day: number; // e.g. 10
}

export interface CalendarMiniMonthAgendaViewProps {
  initialSelectedDay?: number; // default 10
  selectedDateTitle?: string; // e.g. "Wednesday, June 10"
  subtitle?: string; // e.g. "6 events · 3 need a reply"
  events?: CalendarAgendaEvent[];
  onDateSelect?: (day: number) => void;
  onAddEvent?: () => void;
  className?: string;
}

export const DEFAULT_AGENDA_EVENTS: CalendarAgendaEvent[] = [
  {
    id: 'e1',
    title: 'Mobile QA handoff',
    status: 'Upcoming',
    avatars: ['RS', 'MI', 'TA'],
    time: '2:30 pm',
    location: 'Remote',
    day: 10,
  },
  {
    id: 'e2',
    title: 'Quarterly all-hands',
    status: 'Upcoming',
    avatars: ['DV'],
    time: '4:00 pm',
    location: 'Main hall',
    day: 10,
  },
  {
    id: 'e3',
    title: 'Campaign review',
    status: 'Upcoming',
    avatars: ['LV', 'PK', 'JR'],
    time: '10:30 am',
    location: 'Video call',
    day: 10,
  },
  {
    id: 'e4',
    title: 'Hiring panel · Design',
    status: 'Confirmed',
    avatars: ['AC', 'SE'],
    time: '11:00 am',
    location: 'Room 4B',
    day: 10,
  },
  {
    id: 'e5',
    title: 'Platform retro',
    status: 'Confirmed',
    avatars: ['KT', 'BR'],
    time: '5:15 pm',
    location: 'Video call',
    day: 10,
  },
  {
    id: 'e6',
    title: 'Support escalation sync',
    status: 'Tentative',
    avatars: ['WH'],
    time: '6:00 pm',
    location: 'Remote',
    day: 10,
  },
];

// Days in June with dot indicators
const DAYS_WITH_EVENTS = [4, 8, 9, 10, 11, 12, 17, 21, 24];

export const CalendarMiniMonthAgendaView: React.FC<CalendarMiniMonthAgendaViewProps> = ({
  initialSelectedDay = 10,
  selectedDateTitle = 'Wednesday, June 10',
  subtitle = '6 events · 3 need a reply',
  events = DEFAULT_AGENDA_EVENTS,
  onDateSelect,
  onAddEvent,
  className = '',
}) => {
  const [selectedDay, setSelectedDay] = useState(initialSelectedDay);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'confirmed'>('all');
  const [currentMonth, setCurrentMonth] = useState('June');
  const [currentYear, setCurrentYear] = useState('2026');

  const handleDayClick = (day: number) => {
    setSelectedDay(day);
    onDateSelect?.(day);
  };

  const filteredEvents = events.filter((ev) => {
    if (filter === 'upcoming') return ev.status === 'Upcoming';
    if (filter === 'confirmed') return ev.status === 'Confirmed';
    return true;
  });

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#090A0E] text-white p-5 sm:p-7 select-none border border-surface/5 shadow-2xl ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ================= LEFT MINI MONTH CALENDAR (lg:col-span-5) ================= */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0F1117] border border-surface/5 p-4 sm:p-5 text-left">
          {/* Calendar Header with Selectors & Nav */}
          <div className="flex items-center justify-between pb-4">
            <button
              type="button"
              className="w-7 h-7 rounded-lg flex items-center justify-center text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Month & Year Dropdowns */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <select
                  value={currentMonth}
                  onChange={(e) => setCurrentMonth(e.target.value)}
                  className="appearance-none bg-[#171922] hover:bg-[#1E212D] border border-surface/10 rounded-xl pl-3 pr-7 py-1.5 text-xs font-semibold text-white focus:outline-none cursor-pointer"
                >
                  <option value="May">May</option>
                  <option value="June">June</option>
                  <option value="July">July</option>
                </select>
                <ChevronDown className="w-3 h-3 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={currentYear}
                  onChange={(e) => setCurrentYear(e.target.value)}
                  className="appearance-none bg-[#171922] hover:bg-[#1E212D] border border-surface/10 rounded-xl pl-3 pr-7 py-1.5 text-xs font-semibold text-white focus:outline-none cursor-pointer"
                >
                  <option value="2025">2025</option>
                  <option value="2026">2026</option>
                  <option value="2027">2027</option>
                </select>
                <ChevronDown className="w-3 h-3 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <button
              type="button"
              className="w-7 h-7 rounded-lg flex items-center justify-center text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
              aria-label="Next month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 text-center pb-2">
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((w) => (
              <span key={w} className="text-[10px] font-mono font-bold text-fg-muted tracking-wider">
                {w}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {/* Previous month 31 */}
            <div className="h-9 flex items-center justify-center text-xs font-mono text-fg-body">
              31
            </div>

            {/* Days 1 to 30 */}
            {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
              const isSelected = selectedDay === day;
              const hasEvent = DAYS_WITH_EVENTS.includes(day);

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleDayClick(day)}
                  className={`relative h-9 rounded-xl flex flex-col items-center justify-center text-xs font-mono transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-surface text-fg font-bold shadow-lg shadow-white/10 ring-2 ring-surface/50'
                      : 'text-fg-subtle hover:bg-surface/5 hover:text-white'
                  }`}
                >
                  {/* Event dot */}
                  {hasEvent && !isSelected && (
                    <span className="w-1 h-1 rounded-full bg-fg-muted absolute top-1.5" />
                  )}
                  <span>{day}</span>
                </button>
              );
            })}

            {/* Next month days */}
            {[1, 2, 3, 4].map((nd) => (
              <div key={`next-${nd}`} className="h-9 flex items-center justify-center text-xs font-mono text-fg-body">
                {nd}
              </div>
            ))}
          </div>
        </div>

        {/* ================= RIGHT AGENDA EVENTS LIST (lg:col-span-7) ================= */}
        <div className="lg:col-span-7 space-y-3.5 text-left">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-surface/5">
            <div className="space-y-0.5">
              <h2 className="text-base sm:text-lg font-bold tracking-tight text-white">
                {selectedDateTitle}
              </h2>
              <p className="text-xs text-fg-subtle">
                {subtitle}
              </p>
            </div>

            {/* Top Right Actions */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              {/* All events filter dropdown */}
              <div className="relative">
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as any)}
                  className="appearance-none bg-[#12141C] hover:bg-[#181B26] border border-surface/10 rounded-xl pl-3 pr-7 py-1.5 text-xs font-medium text-fg-subtle focus:outline-none cursor-pointer"
                >
                  <option value="all">All events</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="confirmed">Confirmed</option>
                </select>
                <ChevronDown className="w-3 h-3 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Add event button */}
              <button
                type="button"
                onClick={onAddEvent}
                className="px-3.5 py-1.5 rounded-xl bg-surface text-fg hover:bg-line text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-md shadow-white/5 active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                Add
              </button>
            </div>
          </div>

          {/* Agenda Event Cards List */}
          <div className="space-y-2.5">
            {filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="rounded-2xl bg-[#0F1117] hover:bg-[#141720] border border-surface/5 hover:border-surface/15 p-3.5 sm:p-4 transition-all duration-200 flex flex-col gap-2.5 text-left group"
              >
                {/* Event Title */}
                <h4 className="text-xs sm:text-sm font-semibold text-white tracking-tight leading-snug">
                  {ev.title}
                </h4>

                {/* Meta details row: status badge, avatars, time, location */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-fg-subtle">
                  {/* Status badge */}
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${
                      ev.status === 'Upcoming'
                        ? 'bg-surface/[0.04] text-fg-subtle border-surface/5'
                        : ev.status === 'Confirmed'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-300 border-amber-500/20'
                    }`}
                  >
                    {ev.status}
                  </span>

                  {/* Avatars */}
                  <div className="flex items-center -space-x-1">
                    {ev.avatars.map((av, idx) => (
                      <div
                        key={idx}
                        className="w-5 h-5 rounded-full bg-[#202330] border border-surface/10 text-[9px] font-mono font-bold text-slate-200 flex items-center justify-center"
                        title={av}
                      >
                        {av}
                      </div>
                    ))}
                  </div>

                  {/* Time with Clock icon */}
                  <div className="flex items-center gap-1 font-mono text-[11px] text-fg-subtle">
                    <Clock className="w-3 h-3 text-fg-muted" />
                    <span>{ev.time}</span>
                  </div>

                  {/* Location with Pin or Video icon */}
                  <div className="flex items-center gap-1 text-[11px] text-fg-subtle">
                    {ev.location === 'Video call' || ev.location === 'Remote' ? (
                      <Video className="w-3 h-3 text-fg-muted" />
                    ) : (
                      <MapPin className="w-3 h-3 text-fg-muted" />
                    )}
                    <span>{ev.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const CalendarAgendaSplitView = CalendarMiniMonthAgendaView;
export const MiniMonthDayAgenda = CalendarMiniMonthAgendaView;
export const MeetingAgendaCalendar = CalendarMiniMonthAgendaView;
