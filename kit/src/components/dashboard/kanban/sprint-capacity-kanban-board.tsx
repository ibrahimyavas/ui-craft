// Ported from MyUILibrary (SprintCapacityKanbanBoard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { GripVertical } from "@/lib/icons";

export type SprintStageId = 'committed' | 'building' | 'verifying' | 'accepted';

export interface SprintCardItem {
  id: string;
  ticketKey: string; // e.g. "MER-52"
  title: string;
  stage: SprintStageId;
  points: number; // e.g. 2, 3, 5, 8, 13
  assignee: string; // e.g. "MS", "AR", "WC", "PN"
  isBlocked?: boolean;
}

export interface SprintStageCapacity {
  id: SprintStageId;
  label: string;
  currentPoints: number;
  capacityPoints?: number;
}

export interface SprintCapacityKanbanBoardProps {
  sprintTitle?: string;
  sprintSubtitle?: string;
  initialCards?: SprintCardItem[];
  committedCapacity?: number;
  buildingCapacity?: number;
  verifyingCapacity?: number;
  onCardMove?: (cardId: string, newStage: SprintStageId) => void;
  onCardClick?: (card: SprintCardItem) => void;
  className?: string;
}

export const DEFAULT_SPRINT_CARDS: SprintCardItem[] = [
  // Committed
  { id: 'sc1', ticketKey: 'MER-52', title: 'Split the ingest queue by tenant', stage: 'committed', points: 8, assignee: 'MS' },
  { id: 'sc2', ticketKey: 'MER-43', title: 'Per-workspace rate limits', stage: 'committed', points: 8, assignee: 'MS' },
  { id: 'sc3', ticketKey: 'MER-31', title: 'Timezone picker on scheduled reports', stage: 'committed', points: 2, assignee: 'AR' },

  // Building
  { id: 'sc4', ticketKey: 'MER-49', title: 'Retry policy for failed exports', stage: 'building', points: 5, assignee: 'AR' },
  { id: 'sc5', ticketKey: 'MER-45', title: 'Warm the report cache nightly', stage: 'building', points: 5, assignee: 'WC', isBlocked: true },

  // Verifying
  { id: 'sc6', ticketKey: 'MER-47', title: 'Surface sync errors in the header', stage: 'verifying', points: 3, assignee: 'PN' },
  { id: 'sc7', ticketKey: 'MER-38', title: 'Signed URLs for shared exports', stage: 'verifying', points: 3, assignee: 'PN' },

  // Accepted
  { id: 'sc8', ticketKey: 'MER-40', title: 'Trim the onboarding checklist', stage: 'accepted', points: 2, assignee: 'AR' },
  { id: 'sc9', ticketKey: 'MER-35', title: 'Collapse duplicate alert emails', stage: 'accepted', points: 5, assignee: 'WC' },
  { id: 'sc10', ticketKey: 'MER-28', title: 'Backfill missing usage rows', stage: 'accepted', points: 3, assignee: 'MS' },
];

export const SprintCapacityKanbanBoard: React.FC<SprintCapacityKanbanBoardProps> = ({
  sprintTitle = 'Sprint 34 · Meridian',
  sprintSubtitle = '4 June to 18 June. Six days left. Columns show points against capacity.',
  initialCards = DEFAULT_SPRINT_CARDS,
  committedCapacity = 21,
  buildingCapacity = 13,
  verifyingCapacity = 8,
  onCardMove,
  onCardClick,
  className = '',
}) => {
  const [cards, setCards] = useState<SprintCardItem[]>(initialCards);
  const [draggedCardId, setDraggedCardId] = useState<string | null>(null);
  const [activeDropStage, setActiveDropStage] = useState<SprintStageId | null>(null);

  // Dynamic calculations
  const totalCommitted = cards.reduce((sum, c) => sum + c.points, 0);
  const acceptedPoints = cards
    .filter((c) => c.stage === 'accepted')
    .reduce((sum, c) => sum + c.points, 0);
  const burnedPercent = totalCommitted > 0 ? Math.round((acceptedPoints / totalCommitted) * 100) : 0;

  const stageDefinitions: { id: SprintStageId; label: string; capacity?: number }[] = [
    { id: 'committed', label: 'Committed', capacity: committedCapacity },
    { id: 'building', label: 'Building', capacity: buildingCapacity },
    { id: 'verifying', label: 'Verifying', capacity: verifyingCapacity },
    { id: 'accepted', label: 'Accepted' },
  ];

  const handleDragStart = (e: React.DragEvent, cardId: string) => {
    e.dataTransfer.setData('text/plain', cardId);
    setDraggedCardId(cardId);
  };

  const handleDragOver = (e: React.DragEvent, stageId: SprintStageId) => {
    e.preventDefault();
    if (activeDropStage !== stageId) {
      setActiveDropStage(stageId);
    }
  };

  const handleDrop = (e: React.DragEvent, targetStage: SprintStageId) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('text/plain') || draggedCardId;
    if (cardId) {
      setCards((prev) =>
        prev.map((c) => (c.id === cardId ? { ...c, stage: targetStage } : c))
      );
      onCardMove?.(cardId, targetStage);
    }
    setDraggedCardId(null);
    setActiveDropStage(null);
  };

  return (
    <div
      className={`w-full max-w-7xl mx-auto rounded-3xl bg-[#090A0E] text-white p-6 sm:p-8 select-none border border-surface/5 shadow-2xl ${className}`}
    >
      {/* ================= TOP TITLE & SUBTITLE ================= */}
      <div className="text-left pb-6 space-y-1">
        <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white">
          {sprintTitle}
        </h1>
        <p className="text-xs text-fg-subtle font-sans leading-relaxed">
          {sprintSubtitle}
        </p>
      </div>

      {/* ================= SPRINT SUMMARY METRICS STRIP ================= */}
      <div className="rounded-2xl bg-[#0F1117] border border-surface/5 p-4 sm:p-5 mb-8 flex flex-wrap items-center gap-6 sm:gap-12 text-left">
        {/* Metric 1: Committed */}
        <div className="space-y-1 min-w-[100px]">
          <div className="text-[11px] font-medium text-fg-subtle tracking-wide">
            Committed
          </div>
          <div className="text-lg sm:text-xl font-bold tracking-tight text-white font-mono">
            {totalCommitted} pts
          </div>
        </div>

        <div className="hidden sm:block h-9 w-[1px] bg-surface/10" />

        {/* Metric 2: Accepted */}
        <div className="space-y-1 min-w-[100px]">
          <div className="text-[11px] font-medium text-fg-subtle tracking-wide">
            Accepted
          </div>
          <div className="text-lg sm:text-xl font-bold tracking-tight text-white font-mono">
            {acceptedPoints} pts
          </div>
        </div>

        <div className="hidden sm:block h-9 w-[1px] bg-surface/10" />

        {/* Metric 3: Burned */}
        <div className="space-y-1 min-w-[100px]">
          <div className="text-[11px] font-medium text-fg-subtle tracking-wide">
            Burned
          </div>
          <div className="text-lg sm:text-xl font-bold tracking-tight text-white font-mono">
            {burnedPercent}%
          </div>
        </div>
      </div>

      {/* ================= 4 CAPACITY STAGE COLUMNS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 items-start">
        {stageDefinitions.map((stageDef) => {
          const stageCards = cards.filter((c) => c.stage === stageDef.id);
          const currentStagePoints = stageCards.reduce((sum, c) => sum + c.points, 0);
          const isOver = activeDropStage === stageDef.id;

          // Capacity percentage calculation
          const capacityRatio = stageDef.capacity
            ? Math.min(100, Math.round((currentStagePoints / stageDef.capacity) * 100))
            : null;

          return (
            <div
              key={stageDef.id}
              onDragOver={(e) => handleDragOver(e, stageDef.id)}
              onDrop={(e) => handleDrop(e, stageDef.id)}
              className={`flex flex-col rounded-2xl bg-[#101217] border p-3 sm:p-3.5 min-h-[520px] transition-all text-left ${
                isOver
                  ? 'border-blue-500/60 bg-blue-950/10'
                  : 'border-surface/5 hover:border-surface/10'
              }`}
            >
              {/* Column Capacity Header */}
              <div className="pb-3 px-1 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-bold text-white tracking-tight">
                    {stageDef.label}
                  </span>
                  <span className="text-[11px] font-mono text-fg-subtle">
                    {stageDef.capacity
                      ? `${currentStagePoints} / ${stageDef.capacity} pts`
                      : `${currentStagePoints} pts`}
                  </span>
                </div>

                {/* Capacity Progress Bar */}
                {stageDef.capacity && capacityRatio !== null && (
                  <div className="w-full h-1 bg-surface/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        capacityRatio > 100
                          ? 'bg-red-500'
                          : capacityRatio > 80
                          ? 'bg-line-strong'
                          : 'bg-fg-subtle'
                      }`}
                      style={{ width: `${capacityRatio}%` }}
                    />
                  </div>
                )}
              </div>

              {/* Cards List */}
              <div className="space-y-2.5 flex-1 pt-1">
                {stageCards.map((card) => {
                  const isBeingDragged = draggedCardId === card.id;

                  return (
                    <div
                      key={card.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, card.id)}
                      onClick={() => onCardClick?.(card)}
                      className={`group relative rounded-xl bg-[#171922] p-3.5 border cursor-grab active:cursor-grabbing transition-all duration-200 hover:translate-y-[-1px] ${
                        isBeingDragged
                          ? 'opacity-40 border-dashed border-surface/40'
                          : 'border-surface/5 hover:border-surface/20 hover:shadow-lg'
                      }`}
                    >
                      {/* Ticket Header & Status Pill */}
                      <div className="flex items-center justify-between pb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono text-fg-subtle group-hover:text-fg-subtle">
                            {card.ticketKey}
                          </span>

                          {/* Blocked Indicator */}
                          {card.isBlocked && (
                            <span className="flex items-center gap-1 text-[10px] text-white font-medium bg-surface/10 px-1.5 py-0.5 rounded-md">
                              <span className="w-1.5 h-1.5 rounded-full bg-surface animate-pulse" />
                              Blocked
                            </span>
                          )}
                        </div>

                        <GripVertical className="w-3.5 h-3.5 text-fg-body opacity-40 group-hover:opacity-100 transition-opacity" />
                      </div>

                      {/* Card Title */}
                      <h4 className="text-xs sm:text-[13px] font-medium text-slate-100 leading-snug pb-3">
                        {card.title}
                      </h4>

                      {/* Footer Row: Points Pill (Left) & Assignee Avatar (Right) */}
                      <div className="flex items-center justify-between pt-1 border-t border-surface/[0.04]">
                        {/* Points badge */}
                        <div className="px-2 py-0.5 rounded-md bg-surface/[0.04] border border-surface/5 font-mono text-[10px] text-fg-subtle">
                          {card.points}
                        </div>

                        {/* Assignee Avatar Pill */}
                        <div className="w-5 h-5 rounded-full bg-surface/10 text-white font-mono text-[9px] font-bold flex items-center justify-center border border-surface/15">
                          {card.assignee}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {stageCards.length === 0 && (
                  <div className="h-28 rounded-xl border border-dashed border-surface/10 flex items-center justify-center text-xs text-fg-body">
                    Drop items here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const SprintBoard = SprintCapacityKanbanBoard;
export const AgileCapacityBoard = SprintCapacityKanbanBoard;
export const SprintBurnKanban = SprintCapacityKanbanBoard;

