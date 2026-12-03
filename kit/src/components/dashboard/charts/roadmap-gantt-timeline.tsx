// Ported from MyUILibrary (RoadmapGanttTimeline) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Plus } from "@/lib/icons";

export interface GanttTaskItem {
  id: string;
  name: string;
  category?: string;
  startWeek: number; // 0 to 7 (corresponding to W1 to W8)
  spanWeeks: number; // Duration in weeks
  color: 'blue' | 'sky' | 'emerald' | 'purple' | 'amber';
  isMilestoneRow?: boolean;
}

export interface RoadmapGanttTimelineProps {
  quarterTitle?: string;
  onAddTask?: () => void;
  onTaskClick?: (task: GanttTaskItem) => void;
  className?: string;
}

const TIMELINE_WEEKS = [
  { month: 'June', weekLabel: 'Jun 28' },
  { month: 'July', weekLabel: 'Jul 5' },
  { month: 'July', weekLabel: 'Jul 12' },
  { month: 'July', weekLabel: 'Jul 19' },
  { month: 'July', weekLabel: 'Jul 26', isToday: true }, // Görseldeki kırmızı işaretli gün
  { month: 'August', weekLabel: 'Aug 2' },
  { month: 'August', weekLabel: 'Aug 9' },
  { month: 'August', weekLabel: 'Aug 16' },
];

export const DEFAULT_GANTT_TASKS: GanttTaskItem[] = [
  {
    id: 't-group-1',
    name: 'Core Platform',
    category: 'Milestone',
    startWeek: 0,
    spanWeeks: 8,
    color: 'blue',
    isMilestoneRow: true,
  },
  {
    id: 't-1',
    name: 'Web Platform Revamp',
    startWeek: 0,
    spanWeeks: 8,
    color: 'blue',
  },
  {
    id: 't-2',
    name: 'API V2',
    startWeek: 6,
    spanWeeks: 2,
    color: 'sky',
  },
  {
    id: 't-group-2',
    name: 'User Experience',
    category: 'Milestone',
    startWeek: 1,
    spanWeeks: 7,
    color: 'emerald',
    isMilestoneRow: true,
  },
  {
    id: 't-3',
    name: 'Onboarding Flow',
    startWeek: 1,
    spanWeeks: 7,
    color: 'emerald',
  },
  {
    id: 't-4',
    name: 'Beta Program',
    startWeek: 4,
    spanWeeks: 3,
    color: 'amber',
  },
  {
    id: 't-group-3',
    name: 'Design System',
    category: 'Milestone',
    startWeek: 0,
    spanWeeks: 8,
    color: 'purple',
    isMilestoneRow: true,
  },
  {
    id: 't-5',
    name: 'Design Tokens',
    startWeek: 0,
    spanWeeks: 5,
    color: 'purple',
  },
  {
    id: 't-6',
    name: 'Component Library',
    startWeek: 4,
    spanWeeks: 4,
    color: 'purple',
  },
];

export const RoadmapGanttTimeline: React.FC<RoadmapGanttTimelineProps> = ({
  quarterTitle = 'Q3 2026',
  onAddTask,
  onTaskClick,
  className = '',
}) => {
  const [tasks, setTasks] = useState<GanttTaskItem[]>(DEFAULT_GANTT_TASKS);
  const [selectedView] = useState<'Quarter' | 'Month' | 'Year'>('Quarter');
  const [currentQuarter] = useState(quarterTitle);

  const getBarColorClasses = (color: GanttTaskItem['color']) => {
    switch (color) {
      case 'blue':
        return 'bg-[#5B8DF7] text-white shadow-xs';
      case 'sky':
        return 'bg-[#47B5FF] text-white shadow-xs';
      case 'emerald':
        return 'bg-[#48D597] text-fg font-semibold shadow-xs';
      case 'purple':
        return 'bg-[#B084F9] text-white shadow-xs';
      case 'amber':
        return 'bg-[#FBBF24] text-fg font-semibold shadow-xs';
      default:
        return 'bg-blue-500 text-white';
    }
  };

  const handleAddNewTask = () => {
    if (onAddTask) {
      onAddTask();
      return;
    }
    const newTask: GanttTaskItem = {
      id: `task-${Date.now()}`,
      name: `New Task #${tasks.length + 1}`,
      startWeek: Math.floor(Math.random() * 4),
      spanWeeks: 3,
      color: 'sky',
    };
    setTasks([...tasks, newTask]);
  };

  return (
    <div
      className={`w-full max-w-6xl mx-auto bg-surface rounded-3xl border border-line/90 shadow-xl overflow-hidden select-none font-sans ${className}`}
    >
      {/* 1. Top Navigation Toolbar (Görseldeki Quarter, < >, Q3 2026 ve + Add Task) */}
      <div className="px-6 py-4 border-b border-line flex flex-wrap items-center justify-between gap-4">
        {/* Left: View selector & Period title */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              type="button"
              className="flex items-center gap-1.5 text-xs font-semibold text-fg hover:text-blue-600 transition-colors cursor-pointer"
            >
              <span>{selectedView}</span>
              <ChevronDown className="w-3.5 h-3.5 text-fg-subtle" />
            </button>
          </div>

          <div className="flex items-center gap-1 text-fg-subtle">
            <button
              type="button"
              className="p-1 rounded-md hover:bg-canvas-subtle cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="p-1 rounded-md hover:bg-canvas-subtle cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <span className="text-sm font-bold text-fg tracking-tight">
            {currentQuarter}
          </span>
        </div>

        {/* Right: + Add task button */}
        <button
          type="button"
          onClick={handleAddNewTask}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-fg bg-surface-muted border border-line/80 hover:bg-canvas-subtle transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add task</span>
        </button>
      </div>

      {/* 2. Timeline Grid & Rows Container */}
      <div className="overflow-x-auto">
        <div className="min-w-[850px]">
          {/* Timeline Months & Weeks Header */}
          <div className="grid grid-cols-12 border-b border-line text-[11px]">
            {/* Sidebar Column Spacer */}
            <div className="col-span-3 px-6 py-3 font-semibold text-fg-subtle border-r border-line ">
              Tasks
            </div>

            {/* Calendar Weeks Columns (8 columns across 9 col-span) */}
            <div className="col-span-9 grid grid-cols-8 relative">
              {TIMELINE_WEEKS.map((w, idx) => (
                <div
                  key={idx}
                  className={`py-2 px-2 text-center border-r border-line relative ${
                    w.isToday ? 'bg-surface-muted/60 ' : ''
                  }`}
                >
                  <span className="block text-[10px] text-fg-subtle font-medium">
                    {w.month}
                  </span>
                  <div className="mt-0.5 inline-block">
                    {w.isToday ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-fg text-canvas font-bold text-[10px] shadow-xs">
                        {w.weekLabel}
                      </span>
                    ) : (
                      <span className="text-fg-body font-medium">
                        {w.weekLabel}
                      </span>
                    )}
                  </div>

                  {/* Red dot marker on Jul 26 */}
                  {w.isToday && (
                    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-surface z-20" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 3. Task Rows with Gantt Bars */}
          <div className="relative">
            {/* Vertical Red "Today" Line spanning through all rows */}
            <div
              className="absolute top-0 bottom-0 pointer-events-none z-10"
              style={{
                left: `calc(25% + (4.5 / 8) * 75%)`, // Aligned with the center of Jul 26
              }}
            >
              <div className="w-[1.5px] h-full bg-rose-500/80" />
            </div>

            {tasks.map((task) => (
              <div
                key={task.id}
                className={`grid grid-cols-12 border-b border-line/80 text-xs items-center ${
                  task.isMilestoneRow
                    ? 'bg-surface-muted/40 py-2'
                    : 'py-2.5 hover:bg-surface-muted/60 '
                }`}
              >
                {/* Left Task Label */}
                <div className="col-span-3 px-6 truncate font-medium text-fg border-r border-line ">
                  {task.name}
                </div>

                {/* Right 8-Week Column Track */}
                <div className="col-span-9 grid grid-cols-8 relative h-7 items-center">
                  {/* Background vertical week separators */}
                  {TIMELINE_WEEKS.map((w, idx) => (
                    <div
                      key={idx}
                      className={`h-full border-r border-line/60 ${
                        w.isToday ? 'bg-surface-muted/40 ' : ''
                      }`}
                    />
                  ))}

                  {/* The Gantt Bar */}
                  {task.isMilestoneRow ? (
                    // Thin Gray Milestone Guide Bar (Görseldeki ince gri çizgi)
                    <div
                      className="absolute h-[3px] rounded-full bg-line-strong "
                      style={{
                        left: `${(task.startWeek / 8) * 100}%`,
                        width: `${(task.spanWeeks / 8) * 100}%`,
                      }}
                    />
                  ) : (
                    // Colorful Rounded Gantt Pill Bar
                    <div
                      onClick={() => onTaskClick?.(task)}
                      className={`absolute h-6 rounded-lg flex items-center px-3 text-[11px] font-medium truncate cursor-pointer transition-all duration-200 hover:brightness-110 active:scale-98 ${getBarColorClasses(
                        task.color
                      )}`}
                      style={{
                        left: `${(task.startWeek / 8) * 100 + 0.5}%`,
                        width: `${(task.spanWeeks / 8) * 100 - 1}%`,
                      }}
                    >
                      <span className="truncate">{task.name}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

