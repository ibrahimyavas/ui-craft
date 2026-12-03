// Ported from MyUILibrary (PublishingQueueReorderList) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { GripVertical, RotateCcw, ArrowUp, ArrowDown } from "@/lib/icons";

export interface PublishingDraftItem {
  id: string;
  title: string;
  author: string;
  wordCount: number;
  scheduledTime: string;
}

export interface PublishingQueueReorderListProps {
  queueTitle?: string;
  queueSubtitle?: string;
  initialDrafts?: PublishingDraftItem[];
  onOrderChange?: (drafts: PublishingDraftItem[]) => void;
  className?: string;
}

export const DEFAULT_PUBLISHING_DRAFTS: PublishingDraftItem[] = [
  {
    id: 'draft-1',
    title: 'The quiet return of server-side rendering',
    author: 'Nadia Whitfield',
    wordCount: 2140,
    scheduledTime: 'Today 09:00',
  },
  {
    id: 'draft-2',
    title: 'What our 2026 accessibility audit actually changed',
    author: 'Theo Marsh',
    wordCount: 1780,
    scheduledTime: 'Today 13:00',
  },
  {
    id: 'draft-3',
    title: 'Migrating the design system to CSS cascade layers',
    author: 'Priya Raman',
    wordCount: 3020,
    scheduledTime: 'Today 17:00',
  },
  {
    id: 'draft-4',
    title: 'A field guide to database connection pooling',
    author: 'Owen Castellano',
    wordCount: 2460,
    scheduledTime: 'Tue 09:00',
  },
  {
    id: 'draft-5',
    title: 'Why we deleted forty percent of our feature flags',
    author: 'Mara Lindqvist',
    wordCount: 1520,
    scheduledTime: 'Tue 13:00',
  },
  {
    id: 'draft-6',
    title: 'Interviewing engineers without a take-home',
    author: 'Devon Ashby',
    wordCount: 2890,
    scheduledTime: 'Wed 09:00',
  },
  {
    id: 'draft-7',
    title: 'The economics of on-call, three years in',
    author: 'Priya Raman',
    wordCount: 1960,
    scheduledTime: 'Wed 15:00',
  },
  {
    id: 'draft-8',
    title: 'Rewriting our onboarding for the fifth time',
    author: 'Sasha Bloom',
    wordCount: 2310,
    scheduledTime: 'Thu 10:00',
  },
];

export const PublishingQueueReorderList: React.FC<PublishingQueueReorderListProps> = ({
  queueTitle = 'Publishing queue',
  queueSubtitle = 'Drag a handle to change the order these 8 drafts go live.',
  initialDrafts = DEFAULT_PUBLISHING_DRAFTS,
  onOrderChange,
  className = '',
}) => {
  const [drafts, setDrafts] = useState<PublishingDraftItem[]>(initialDrafts);
  const [draggingIdx, setDraggingIdx] = useState<number | null>(null);

  const handleResetOrder = () => {
    setDrafts(initialDrafts);
    onOrderChange?.(initialDrafts);
  };

  const moveDraft = (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= drafts.length) return;
    const updated = [...drafts];
    const [moved] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, moved);
    setDrafts(updated);
    onOrderChange?.(updated);
  };

  const onDragStart = (e: React.DragEvent, index: number) => {
    setDraggingIdx(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const onDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggingIdx === null || draggingIdx === index) return;
    moveDraft(draggingIdx, index);
    setDraggingIdx(index);
  };

  const onDragEnd = () => {
    setDraggingIdx(null);
  };

  return (
    <div
      className={`w-full max-w-4xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left pb-4 border-b border-surface/5">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {queueTitle}
          </h3>
          <p className="text-xs text-fg-subtle">
            {queueSubtitle}
          </p>
        </div>

        {/* Reset Order Button */}
        <button
          type="button"
          onClick={handleResetOrder}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface/10 hover:border-surface/20 bg-[#12141C] text-xs font-semibold text-fg-subtle hover:text-white transition-all cursor-pointer self-start sm:self-auto active:scale-95"
        >
          <RotateCcw className="w-3.5 h-3.5 text-fg-subtle" />
          <span>Reset order</span>
        </button>
      </div>

      {/* ================= REORDERABLE DRAFT ROWS ================= */}
      <div className="space-y-2">
        {drafts.map((draft, idx) => (
          <div
            key={draft.id}
            draggable
            onDragStart={(e) => onDragStart(e, idx)}
            onDragOver={(e) => onDragOver(e, idx)}
            onDragEnd={onDragEnd}
            className={`group flex items-center justify-between p-3 sm:px-4 sm:py-3.5 rounded-2xl bg-[#0E1016] border transition-all cursor-grab active:cursor-grabbing ${
              draggingIdx === idx
                ? 'border-surface/40 bg-[#161922] opacity-80 shadow-lg scale-[1.01]'
                : 'border-surface/5 hover:border-surface/15 hover:bg-[#12141C]'
            }`}
          >
            {/* Left: Drag Grip Handle & Sequence Index */}
            <div className="flex items-center gap-3">
              <GripVertical className="w-4 h-4 text-fg-body group-hover:text-fg-subtle transition-colors shrink-0" />
              <span className="font-mono text-xs text-fg-muted font-semibold w-4 text-center">
                {idx + 1}
              </span>

              {/* Title & Author Info */}
              <div className="text-left space-y-0.5 pl-1">
                <h4 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-slate-100">
                  {draft.title}
                </h4>
                <p className="text-[11px] text-fg-subtle">
                  {draft.author} · {draft.wordCount.toLocaleString()} words
                </p>
              </div>
            </div>

            {/* Right: Scheduled Time & Quick Shift Arrows */}
            <div className="flex items-center gap-3 font-mono text-xs text-fg-subtle shrink-0">
              {/* Desktop/Tablet Arrow Buttons for accessibility */}
              <div className="hidden sm:flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={(e) => {
                    e.stopPropagation();
                    moveDraft(idx, idx - 1);
                  }}
                  className="p-1 hover:text-white disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed"
                  title="Move Up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === drafts.length - 1}
                  onClick={(e) => {
                    e.stopPropagation();
                    moveDraft(idx, idx + 1);
                  }}
                  className="p-1 hover:text-white disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed"
                  title="Move Down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Scheduled Time Text */}
              <span className="text-fg-subtle font-medium text-right min-w-[75px]">
                {draft.scheduledTime}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const ContentPublishingQueue = PublishingQueueReorderList;
export const EditorialDraftReorderList = PublishingQueueReorderList;
export const DragDropPublishingQueue = PublishingQueueReorderList;

