// Ported from MyUILibrary (MobileInboxTaskChecklist) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Search, Plus, Check } from "@/lib/icons";

export interface InboxTask {
  id: string;
  title: string;
  dueLabel: string;
  completed?: boolean;
}

export interface MobileInboxTaskChecklistProps {
  inboxTitle?: string;
  sectionHeader?: string;
  initialTasks?: InboxTask[];
  className?: string;
  onAddTaskClick?: () => void;
}

export const DEFAULT_INBOX_TASKS: InboxTask[] = [
  {
    id: 'it-1',
    title: 'Send the Northwind renewal quote',
    dueLabel: 'Due today',
    completed: false,
  },
  {
    id: 'it-2',
    title: 'Review Cedar Labs onboarding notes',
    dueLabel: 'Due today',
    completed: false,
  },
  {
    id: 'it-3',
    title: 'Approve the refund for order 4192',
    dueLabel: 'Tomorrow',
    completed: false,
  },
  {
    id: 'it-4',
    title: 'Draft the Q3 pipeline summary',
    dueLabel: 'Thursday',
    completed: false,
  },
  {
    id: 'it-5',
    title: 'Call Harbor Coffee about seat count',
    dueLabel: 'Friday',
    completed: false,
  },
  {
    id: 'it-6',
    title: 'Close out the Meridian pilot checklist',
    dueLabel: 'Friday',
    completed: false,
  },
  {
    id: 'it-7',
    title: 'Update the Q3 forecast assumptions',
    dueLabel: 'Next week',
    completed: false,
  },
];

export const MobileInboxTaskChecklist: React.FC<MobileInboxTaskChecklistProps> = ({
  inboxTitle = 'Inbox',
  sectionHeader: _sectionHeader = '7 OPEN',
  initialTasks = DEFAULT_INBOX_TASKS,
  className = '',
  onAddTaskClick,
}) => {
  const [tasks, setTasks] = useState<InboxTask[]>(initialTasks);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const openCount = tasks.filter((t) => !t.completed).length;

  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className={`w-full max-w-[390px] mx-auto min-h-[580px] rounded-[38px] bg-[#090A0E] text-slate-200 border border-surface/10 p-6 select-none shadow-2xl space-y-6 text-left relative flex flex-col justify-between overflow-hidden ${className}`}
    >
      <div className="space-y-4">
        {/* ================= TOP TITLE BAR ================= */}
        <div className="flex items-center justify-between pt-1">
          <h1 className="text-base font-bold text-white tracking-tight font-sans">
            {inboxTitle}
          </h1>

          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-1 text-fg-subtle hover:text-white transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>

        {searchOpen && (
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search inbox tasks..."
            className="w-full px-3 py-1.5 rounded-xl bg-[#141620] border border-surface/10 text-xs text-white placeholder-fg-subtle focus:outline-none focus:border-surface/20"
            autoFocus
          />
        )}

        {/* Section Header */}
        <div className="text-[11px] font-bold text-fg-muted tracking-wider uppercase font-mono">
          {searchQuery ? `${filteredTasks.length} RESULTS` : `${openCount} OPEN`}
        </div>

        {/* ================= TASK CHECKLIST ITEMS ================= */}
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className="flex items-start gap-3.5 group cursor-pointer"
            >
              {/* Circular Checkbox */}
              <button
                type="button"
                className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                  task.completed
                    ? 'bg-surface border-surface text-fg'
                    : 'border-slate-600 group-hover:border-line-strong bg-transparent'
                }`}
              >
                {task.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
              </button>

              {/* Task Details */}
              <div className="space-y-0.5">
                <div
                  className={`text-xs font-semibold tracking-tight transition-colors ${
                    task.completed
                      ? 'text-fg-muted line-through'
                      : 'text-slate-200 group-hover:text-white'
                  }`}
                >
                  {task.title}
                </div>
                <div className="text-[11px] text-fg-muted font-sans">
                  {task.dueLabel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= FLOATING ACTION BUTTON (FAB) ================= */}
      <div className="flex justify-end pt-4">
        <button
          type="button"
          onClick={onAddTaskClick}
          className="w-12 h-12 rounded-full bg-surface text-fg hover:bg-line flex items-center justify-center transition-all shadow-xl hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Plus className="w-6 h-6 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const MobileTaskInboxChecklist = MobileInboxTaskChecklist;
export const TodoInboxMobileView = MobileInboxTaskChecklist;
export const CompanionInboxChecklist = MobileInboxTaskChecklist;

