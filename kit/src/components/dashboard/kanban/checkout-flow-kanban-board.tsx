// Ported from MyUILibrary (CheckoutFlowKanbanBoard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  Folder,
  Search,
  Star,
  MoreHorizontal,
  Plus,
  ChevronRight,
  CheckCircle2 } from "@/lib/icons";

export interface KanbanTask {
  id: string;
  title: string;
  columnId: 'in-progress' | 'in-review' | 'done';
}

export interface CheckoutFlowKanbanBoardProps {
  projectTitle?: string;
  breadcrumb?: string;
  initialTasks?: KanbanTask[];
  className?: string;
}

export const DEFAULT_KANBAN_TASKS: KanbanTask[] = [
  { id: 'kt-1', title: 'Wallet sheet', columnId: 'in-progress' },
  { id: 'kt-2', title: 'Card vaulting', columnId: 'in-progress' },
  { id: 'kt-3', title: 'Step-up challenge state', columnId: 'in-review' },
  { id: 'kt-4', title: 'Order summary', columnId: 'done' },
  { id: 'kt-5', title: 'Tax breakdown', columnId: 'done' },
];

export const CheckoutFlowKanbanBoard: React.FC<CheckoutFlowKanbanBoardProps> = ({
  projectTitle = 'Checkout Flow',
  breadcrumb: _breadcrumb = 'Products > Mobile > Checkout Flow',
  initialTasks = DEFAULT_KANBAN_TASKS,
  className = '',
}) => {
  const [tasks, setTasks] = useState<KanbanTask[]>(initialTasks);
  const [activeTab, setActiveTab] = useState<'Discussion' | 'Tasks' | 'Timeline' | 'Files' | 'Overview'>('Tasks');
  const [isStarred, setIsStarred] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [showAddInput, setShowAddInput] = useState(false);

  const moveTask = (taskId: string, targetCol: KanbanTask['columnId']) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, columnId: targetCol } : t))
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const newTask: KanbanTask = {
      id: `task-${Date.now()}`,
      title: newTaskTitle.trim(),
      columnId: 'in-progress',
    };
    setTasks((prev) => [...prev, newTask]);
    setNewTaskTitle('');
    setShowAddInput(false);
  };

  const inProgressTasks = tasks.filter((t) => t.columnId === 'in-progress');
  const inReviewTasks = tasks.filter((t) => t.columnId === 'in-review');
  const doneTasks = tasks.filter((t) => t.columnId === 'done');

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP TITLE & ACTIONS ================= */}
      <div className="space-y-1.5 text-left">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {projectTitle}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="p-1.5 rounded-lg text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsStarred(!isStarred)}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isStarred ? 'text-amber-400 fill-amber-400' : 'text-fg-subtle hover:text-white hover:bg-surface/5'
              }`}
            >
              <Star className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="p-1.5 rounded-lg text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-fg-muted font-sans">
          <Folder className="w-3.5 h-3.5 text-fg-subtle" />
          <span>Products</span>
          <ChevronRight className="w-3 h-3 text-fg-body" />
          <Folder className="w-3.5 h-3.5 text-fg-subtle" />
          <span>Mobile</span>
          <ChevronRight className="w-3 h-3 text-fg-body" />
          <span className="font-semibold text-white">{projectTitle}</span>
        </div>
      </div>

      {/* ================= TABS & TEAM AVATAR STACK ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface/5 pb-3">
        {/* Tabs */}
        <div className="flex items-center gap-6 text-xs font-medium">
          <button
            type="button"
            onClick={() => setActiveTab('Discussion')}
            className={`flex items-center gap-1.5 pb-2 transition-colors cursor-pointer ${
              activeTab === 'Discussion'
                ? 'text-white font-bold border-b-2 border-surface'
                : 'text-fg-subtle hover:text-white'
            }`}
          >
            <span>Discussion</span>
            <span className="px-1.5 py-0.2 rounded-full bg-[#181B26] text-[10px] font-mono text-fg-subtle">
              3
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('Tasks')}
            className={`pb-2 transition-colors cursor-pointer ${
              activeTab === 'Tasks'
                ? 'text-white font-bold border-b-2 border-surface'
                : 'text-fg-subtle hover:text-white'
            }`}
          >
            Tasks
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('Timeline')}
            className={`pb-2 transition-colors cursor-pointer ${
              activeTab === 'Timeline'
                ? 'text-white font-bold border-b-2 border-surface'
                : 'text-fg-subtle hover:text-white'
            }`}
          >
            Timeline
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('Files')}
            className={`pb-2 transition-colors cursor-pointer ${
              activeTab === 'Files'
                ? 'text-white font-bold border-b-2 border-surface'
                : 'text-fg-subtle hover:text-white'
            }`}
          >
            Files
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('Overview')}
            className={`pb-2 transition-colors cursor-pointer ${
              activeTab === 'Overview'
                ? 'text-white font-bold border-b-2 border-surface'
                : 'text-fg-subtle hover:text-white'
            }`}
          >
            Overview
          </button>
        </div>

        {/* Right Stack: + button & Avatars */}
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setShowAddInput(!showAddInput)}
            className="w-7 h-7 rounded-full bg-surface text-fg hover:bg-line flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>

          {/* Avatar stack */}
          <div className="flex items-center -space-x-1.5">
            {['AN', 'RK', 'TN', 'JD'].map((initials) => (
              <div
                key={initials}
                className="w-6 h-6 rounded-full bg-[#181B26] border border-[#090A0E] flex items-center justify-center text-[9px] font-bold text-fg-subtle font-mono shadow-xs"
              >
                {initials}
              </div>
            ))}
            <div className="w-6 h-6 rounded-full bg-[#141620] border border-[#090A0E] flex items-center justify-center text-[9px] font-bold text-fg-subtle font-mono">
              +9
            </div>
          </div>
        </div>
      </div>

      {/* ================= OPTIONAL QUICK ADD INPUT ================= */}
      {showAddInput && (
        <form onSubmit={handleAddTask} className="flex items-center gap-2 text-xs text-left">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="New task name (will add to In Progress)..."
            className="flex-1 px-3.5 py-2 rounded-xl bg-[#12141C] border border-surface/10 text-white placeholder-fg-subtle focus:outline-none focus:border-surface/20"
            autoFocus
          />
          <button
            type="submit"
            className="px-3.5 py-2 rounded-xl bg-surface text-fg font-bold hover:bg-line"
          >
            Add
          </button>
          <button
            type="button"
            onClick={() => setShowAddInput(false)}
            className="px-3 py-2 rounded-xl text-fg-subtle hover:text-white"
          >
            Cancel
          </button>
        </form>
      )}

      {/* ================= 3 KANBAN COLUMNS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
        {/* Column 1: In progress */}
        <div className="p-4 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-fg-subtle">In progress</span>
            <span className="text-[11px] font-mono text-fg-muted">{inProgressTasks.length}</span>
          </div>

          <div className="space-y-2">
            {inProgressTasks.map((task) => (
              <div
                key={task.id}
                className="p-3.5 rounded-xl bg-[#141620] border border-surface/5 hover:border-surface/15 transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white tracking-tight">
                    {task.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => moveTask(task.id, 'in-review')}
                    title="Move to In review"
                    className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-surface/10 text-fg-subtle hover:text-white transition-opacity text-[10px] font-mono"
                  >
                    Review →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: In review */}
        <div className="p-4 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-fg-subtle">In review</span>
            <span className="text-[11px] font-mono text-fg-muted">{inReviewTasks.length}</span>
          </div>

          <div className="space-y-2">
            {inReviewTasks.map((task) => (
              <div
                key={task.id}
                className="p-3.5 rounded-xl bg-[#141620] border border-surface/5 hover:border-surface/15 transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white tracking-tight">
                    {task.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => moveTask(task.id, 'done')}
                    title="Mark Done"
                    className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-surface/10 text-emerald-400 transition-opacity text-[10px] font-mono"
                  >
                    Done ✓
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3: Done */}
        <div className="p-4 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-fg-subtle">Done</span>
            <span className="text-[11px] font-mono text-fg-muted">{doneTasks.length}</span>
          </div>

          <div className="space-y-2">
            {doneTasks.map((task) => (
              <div
                key={task.id}
                className="p-3.5 rounded-xl bg-[#141620] border border-surface/5 hover:border-surface/15 transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white tracking-tight">
                    {task.title}
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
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
export const ProjectTasksKanbanHeaderBoard = CheckoutFlowKanbanBoard;
export const MobileProjectKanbanView = CheckoutFlowKanbanBoard;
export const SprintTaskColumnsBoard = CheckoutFlowKanbanBoard;

