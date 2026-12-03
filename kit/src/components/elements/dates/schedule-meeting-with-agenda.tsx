// Ported from MyUILibrary (ScheduleMeetingWithAgenda) onto kit tokens.
import * as React from "react";
import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Check,
  RotateCcw,
  Plus,
  Trash2,
  Play,
  Pause,
  ListTodo,
  Timer } from "@/lib/icons";

export interface AgendaEventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  duration?: string;
  tag?: string;
  attendees?: string[];
}

export interface ScheduleMeetingWithAgendaProps {
  title?: string;
  initialDate?: number;
  initialMonth?: string;
  initialYear?: number;
  initialTime?: string;
  timeSlots?: string[];
  initialAgenda?: AgendaEventItem[];
  showTabs?: boolean;
  showFooter?: boolean;
  footerText?: string;
  onConfirm?: (data: { date: string; time: string; duration: number }) => void;
  onReset?: () => void;
  className?: string;
}

export const DEFAULT_TIME_SLOTS = [
  '08:00 AM',
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
];

export const DEFAULT_AGENDA_ITEMS: AgendaEventItem[] = [
  {
    id: 'evt-1',
    title: 'Ürün Tasarım İncelemesi (Design Review)',
    date: '27 Eylül 2025',
    time: '10:00 AM',
    duration: '45 dk',
    tag: 'Tasarım',
    attendees: ['Ahmet Y.', 'Selin K.'],
  },
  {
    id: 'evt-2',
    title: 'Haftalık Sprint Planlama & Senkronizasyon',
    date: '28 Eylül 2025',
    time: '02:00 PM',
    duration: '60 dk',
    tag: 'Yönetim',
    attendees: ['Caner B.', 'Merve D.'],
  },
];

export const ScheduleMeetingWithAgenda: React.FC<ScheduleMeetingWithAgendaProps> = ({
  title = 'Schedule a Meeting',
  initialDate = 27,
  initialMonth = 'September',
  initialYear = 2025,
  initialTime = '10:00 AM',
  timeSlots = DEFAULT_TIME_SLOTS,
  initialAgenda = DEFAULT_AGENDA_ITEMS,
  showTabs = true,
  showFooter = true,
  footerText = 'Minimal design • made by cuixxx.com',
  onConfirm,
  onReset,
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState<'schedule' | 'timer' | 'agenda'>('schedule');
  const [selectedDay, setSelectedDay] = useState<number>(initialDate);
  const [selectedMonth] = useState<string>(initialMonth);
  const [selectedYear] = useState<number>(initialYear);
  const [selectedTime, setSelectedTime] = useState<string>(initialTime);

  // Timer State
  const [durationMinutes, setDurationMinutes] = useState<number>(30);
  const [timeLeft, setTimeLeft] = useState<number>(30 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  // Agenda State
  const [agendaList, setAgendaList] = useState<AgendaEventItem[]>(initialAgenda);
  const [newMeetingTitle, setNewMeetingTitle] = useState('');
  const [confirmedNotice, setConfirmedNotice] = useState<string | null>(null);

  // Timer Countdown Logic
  useEffect(() => {
    let interval: ReturnType<typeof setTimeout> | null = null;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsTimerRunning(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timeLeft]);

  const handleDurationSelect = (mins: number) => {
    setDurationMinutes(mins);
    setTimeLeft(mins * 60);
    setIsTimerRunning(false);
  };

  const formatTimerDisplay = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleReset = () => {
    setSelectedDay(initialDate);
    setSelectedTime(initialTime);
    setConfirmedNotice(null);
    onReset?.();
  };

  const handleConfirm = () => {
    const dateString = `${selectedDay} ${selectedMonth} ${selectedYear}`;
    const newEvent: AgendaEventItem = {
      id: `evt-${Date.now()}`,
      title: newMeetingTitle.trim() || `${title} (${selectedTime})`,
      date: dateString,
      time: selectedTime,
      duration: `${durationMinutes} dk`,
      tag: 'Planlandı',
      attendees: ['Siz'],
    };

    setAgendaList((prev) => [newEvent, ...prev]);
    setNewMeetingTitle('');
    setConfirmedNotice(`${dateString} saat ${selectedTime} için randevu oluşturuldu!`);
    onConfirm?.({ date: dateString, time: selectedTime, duration: durationMinutes });

    setTimeout(() => {
      setConfirmedNotice(null);
    }, 3500);
  };

  const removeAgendaEvent = (id: string) => {
    setAgendaList((prev) => prev.filter((item) => item.id !== id));
  };

  // Calendar Day Matrices for September 2025 (Starts on Monday Sept 1st, 30 Days)
  const prevMonthDays = [31];
  const currentMonthDays = Array.from({ length: 30 }, (_, i) => i + 1);
  const nextMonthDays = [1, 2, 3, 4];
  const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  return (
    <div
      className={`w-full max-w-2xl mx-auto bg-surface text-fg rounded-3xl border border-line/80 p-6 sm:p-8 shadow-xl select-none flex flex-col justify-between transition-all ${className}`}
    >
      {/* ========================================================================= */}
      {/* TOP BAR: TITLE + OPTIONAL TAB SELECTOR */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line ">
        <div>
          <h2 className="text-base sm:text-lg font-bold tracking-tight text-fg ">
            {title}
          </h2>
          <span className="text-xs text-fg-subtle block mt-0.5">
            {selectedDay} {selectedMonth} {selectedYear} • {selectedTime}
          </span>
        </div>

        {/* 3 Modes Switcher Tabs: Schedule | Timer | Agenda */}
        {showTabs && (
          <div className="flex items-center p-1 rounded-xl bg-canvas-subtle border border-line/60 text-xs font-medium">
            <button
              type="button"
              onClick={() => setActiveTab('schedule')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'schedule'
                  ? 'bg-surface text-fg shadow-xs font-bold'
                  : 'text-fg-muted hover:text-fg '
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>Tarih & Saat</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('timer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'timer'
                  ? 'bg-surface text-fg shadow-xs font-bold'
                  : 'text-fg-muted hover:text-fg '
              }`}
            >
              <Timer className="w-3.5 h-3.5" />
              <span>Zamanlayıcı</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('agenda')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'agenda'
                  ? 'bg-surface text-fg shadow-xs font-bold'
                  : 'text-fg-muted hover:text-fg '
              }`}
            >
              <ListTodo className="w-3.5 h-3.5" />
              <span>Ajanda ({agendaList.length})</span>
            </button>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: EXACT CALENDAR & TIME PICKER FROM USER SCREENSHOT */}
      {/* ========================================================================= */}
      {activeTab === 'schedule' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 py-6 items-start">
          {/* Left Panel: Calendar */}
          <div className="bg-surface-muted/50 rounded-2xl p-5 border border-line ">
            {/* Calendar Month Header */}
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                className="p-1.5 rounded-lg hover:bg-line/60 text-fg-muted transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold tracking-tight text-fg ">
                {selectedMonth} {selectedYear}
              </span>
              <button
                type="button"
                className="p-1.5 rounded-lg hover:bg-line/60 text-fg-muted transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Weekdays Row */}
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

            {/* Days Matrix */}
            <div className="grid grid-cols-7 gap-1 text-center">
              {/* Previous Month Faded Days */}
              {prevMonthDays.map((d) => (
                <div
                  key={`prev-${d}`}
                  className="h-8 flex items-center justify-center text-xs text-canvas font-normal"
                >
                  {d}
                </div>
              ))}

              {/* Current Month Days */}
              {currentMonthDays.map((d) => {
                const isSelected = selectedDay === d;

                return (
                  <button
                    key={`day-${d}`}
                    type="button"
                    onClick={() => setSelectedDay(d)}
                    className={`h-8 w-8 mx-auto rounded-lg text-xs font-medium transition-all flex flex-col items-center justify-center relative cursor-pointer ${
                      isSelected
                        ? 'bg-fg text-canvas font-bold shadow-md scale-105'
                        : 'text-fg hover:bg-line/60 '
                    }`}
                  >
                    <span>{d}</span>
                    {/* Visual dot beneath selected item as in screenshot */}
                    {isSelected && (
                      <span className="w-1 h-0.5 rounded-full bg-surface mt-0.5 opacity-80" />
                    )}
                  </button>
                );
              })}

              {/* Next Month Faded Days */}
              {nextMonthDays.map((d) => (
                <div
                  key={`next-${d}`}
                  className="h-8 flex items-center justify-center text-xs text-canvas font-normal"
                >
                  {d}
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel: Pick a Time (2 Columns of Rounded Slots) */}
          <div className="bg-surface-muted/50 rounded-2xl p-5 border border-line flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-fg-muted block mb-3">
                Pick a time
              </span>

              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map((slot) => {
                  const isSelected = selectedTime === slot;

                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all text-center cursor-pointer ${
                        isSelected
                          ? 'bg-fg text-canvas border-fg shadow-xs font-bold'
                          : 'bg-surface text-fg border-line/80 hover:border-line-strong '
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: TIMER & MEETING DURATION (ZAMANLAYICI / TOPLANTI SÜRESİ) */}
      {/* ========================================================================= */}
      {activeTab === 'timer' && (
        <div className="py-6 space-y-6 animate-fade-in">
          {/* Large Countdown Display */}
          <div className="bg-surface-muted rounded-2xl p-6 border border-line flex flex-col items-center justify-center text-center">
            <span className="text-xs font-bold text-fg-subtle uppercase tracking-wider mb-2">
              Kalan Süre (Countdown Timer)
            </span>
            <div className="text-5xl sm:text-6xl font-mono font-black tracking-tight text-fg ">
              {formatTimerDisplay(timeLeft)}
            </div>

            {/* Timer Play / Pause / Reset Controls */}
            <div className="flex items-center gap-3 mt-6">
              <button
                type="button"
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-fg text-canvas font-bold text-xs shadow-md hover:opacity-90 cursor-pointer"
              >
                {isTimerRunning ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Duraklat</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Başlat</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsTimerRunning(false);
                  setTimeLeft(durationMinutes * 60);
                }}
                className="p-2 rounded-xl border border-line hover:bg-canvas-subtle text-fg-body cursor-pointer transition-colors"
                title="Sıfırla"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Preset Durations */}
          <div>
            <span className="text-xs font-bold text-fg-muted block mb-2">
              Hazır Toplantı Süreleri:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[15, 30, 45, 60].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => handleDurationSelect(mins)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                    durationMinutes === mins
                      ? 'bg-fg text-canvas border-fg shadow-xs font-bold'
                      : 'bg-surface text-fg-body border-line hover:border-line-strong'
                  }`}
                >
                  {mins} Dakika
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: AGENDAS & UPCOMING EVENTS (AJANDA / ETKİNLİK LİSTESİ) */}
      {/* ========================================================================= */}
      {activeTab === 'agenda' && (
        <div className="py-6 space-y-4 animate-fade-in">
          {/* Add Agenda Item Quick Input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={newMeetingTitle}
              onChange={(e) => setNewMeetingTitle(e.target.value)}
              placeholder="Yeni ajanda konusu veya etkinlik başlığı girin..."
              className="flex-1 px-4 py-2 text-xs rounded-xl bg-surface-muted border border-line focus:outline-none focus:border-line-strong text-fg "
            />
            <button
              type="button"
              onClick={handleConfirm}
              className="px-4 py-2 rounded-xl bg-fg text-canvas text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Ekle</span>
            </button>
          </div>

          {/* Agenda List */}
          <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
            {agendaList.length === 0 ? (
              <div className="text-center py-8 text-xs text-fg-subtle">
                Henüz planlanmış bir ajanda etkinliği yok.
              </div>
            ) : (
              agendaList.map((evt) => (
                <div
                  key={evt.id}
                  className="p-3.5 rounded-2xl bg-surface-muted border border-line flex items-center justify-between gap-3 group"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-fg ">
                        {evt.title}
                      </span>
                      {evt.tag && (
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-medium">
                          {evt.tag}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-fg-subtle">
                      <span>
                        📅 {evt.date} • ⏰ {evt.time}
                      </span>
                      {evt.duration && <span>⏳ {evt.duration}</span>}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeAgendaEvent(evt.id)}
                    className="p-1.5 rounded-lg text-fg-subtle hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                    title="Etkinliği Sil"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Confirmation Notification Toast */}
      {confirmedNotice && (
        <div className="p-3 mb-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2 animate-fade-in">
          <Check className="w-4 h-4 text-emerald-500" />
          <span>{confirmedNotice}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* BOTTOM ACTIONS: RESET & CONFIRM PILL BUTTON (EXACT SCREENSHOT MATCH) */}
      {/* ========================================================================= */}
      <div className="pt-4 border-t border-line flex items-center justify-between">
        <button
          type="button"
          onClick={handleReset}
          className="text-xs font-medium text-fg-subtle hover:text-fg transition-colors cursor-pointer"
        >
          Reset
        </button>

        <button
          type="button"
          onClick={handleConfirm}
          className="py-2 px-6 rounded-xl bg-[#555] hover:bg-[#333] text-canvas text-xs font-medium transition-all shadow-md active:scale-95 cursor-pointer"
        >
          Confirm
        </button>
      </div>

      {/* Optional Minimalist Footer Credit */}
      {showFooter && footerText && (
        <div className="text-center pt-6 text-[10px] text-fg-subtle font-sans tracking-wide">
          {footerText}
        </div>
      )}
    </div>
  );
};

