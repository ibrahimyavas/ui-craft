// Ported from MyUILibrary (WorkstreamsSwimlaneBoard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ChevronDown, ChevronRight, GripVertical } from "@/lib/icons";

export type StageId = 'todo' | 'in_progress' | 'in_review' | 'shipped';

export interface SwimlaneCard {
  id: string;
  ticketKey: string; // e.g. "HAL-231"
  title: string;
  laneId: string; // e.g. "billing", "identity", "platform"
  stage: StageId;
  points: number; // e.g. 2, 3, 5, 8, 13
}

export interface SwimlaneDef {
  id: string;
  name: string;
  leadAvatar: string; // e.g. "AR", "WC", "MS"
}

export interface WorkstreamsSwimlaneBoardProps {
  boardTitle?: string;
  boardSubtitle?: string;
  stages?: { id: StageId; label: string }[];
  swimlanes?: SwimlaneDef[];
  initialCards?: SwimlaneCard[];
  onCardMove?: (cardId: string, newLaneId: string, newStage: StageId) => void;
  onCardClick?: (card: SwimlaneCard) => void;
  className?: string;
}

export const DEFAULT_STAGES: { id: StageId; label: string }[] = [
  { id: 'todo', label: 'To do' },
  { id: 'in_progress', label: 'In progress' },
  { id: 'in_review', label: 'In review' },
  { id: 'shipped', label: 'Shipped' },
];

export const DEFAULT_SWIMLANES: SwimlaneDef[] = [
  { id: 'billing', name: 'Billing & invoicing', leadAvatar: 'AR' },
  { id: 'identity', name: 'Identity', leadAvatar: 'WC' },
  { id: 'platform', name: 'Platform reliability', leadAvatar: 'MS' },
];

export const DEFAULT_SWIMLANE_CARDS: SwimlaneCard[] = [
  // Lane 1: Billing
  { id: 'b1', ticketKey: 'HAL-231', title: 'Proration preview in checkout', laneId: 'billing', stage: 'todo', points: 2 },
  { id: 'b2', ticketKey: 'HAL-241', title: 'Retry webhooks on timeout', laneId: 'billing', stage: 'in_progress', points: 3 },
  { id: 'b3', ticketKey: 'HAL-238', title: 'Seat drift after downgrade', laneId: 'billing', stage: 'in_progress', points: 5 },
  { id: 'b4', ticketKey: 'HAL-217', title: 'Invoice PDF redesign', laneId: 'billing', stage: 'shipped', points: 8 },

  // Lane 2: Identity
  { id: 'i1', ticketKey: 'HAL-208', title: 'Rotate signing keys live', laneId: 'identity', stage: 'todo', points: 8 },
  { id: 'i2', ticketKey: 'HAL-233', title: 'SCIM group mapping', laneId: 'identity', stage: 'in_progress', points: 5 },
  { id: 'i3', ticketKey: 'HAL-228', title: 'Session revocation on role change', laneId: 'identity', stage: 'in_review', points: 3 },

  // Lane 3: Platform
  { id: 'p1', ticketKey: 'HAL-203', title: 'Shard the events table', laneId: 'platform', stage: 'todo', points: 13 },
  { id: 'p2', ticketKey: 'HAL-221', title: 'Cache invalidation latency', laneId: 'platform', stage: 'in_progress', points: 3 },
  { id: 'p3', ticketKey: 'HAL-236', title: 'Audit export past 90 days', laneId: 'platform', stage: 'in_review', points: 5 },
  { id: 'p4', ticketKey: 'HAL-214', title: 'Backfill EU tenant regions', laneId: 'platform', stage: 'shipped', points: 2 },
];

export const WorkstreamsSwimlaneBoard: React.FC<WorkstreamsSwimlaneBoardProps> = ({
  boardTitle = 'Workstreams',
  boardSubtitle = 'Three lanes across four stages. Drag between any cell, or press space on a card to move it with the arrow keys.',
  stages = DEFAULT_STAGES,
  swimlanes = DEFAULT_SWIMLANES,
  initialCards = DEFAULT_SWIMLANE_CARDS,
  onCardMove,
  onCardClick,
  className = '',
}) => {
  const [cards, setCards] = useState<SwimlaneCard[]>(initialCards);
  const [collapsedLanes, setCollapsedLanes] = useState<Record<string, boolean>>({});
  const [draggedCardId, setDraggedCardId] = useState<string | null>(null);
  const [hoverCell, setHoverCell] = useState<string | null>(null);

  const toggleLane = (laneId: string) => {
    setCollapsedLanes((prev) => ({ ...prev, [laneId]: !prev[laneId] }));
  };

  const allCollapsed = swimlanes.every((l) => collapsedLanes[l.id]);

  const toggleCollapseAll = () => {
    if (allCollapsed) {
      setCollapsedLanes({});
    } else {
      const next: Record<string, boolean> = {};
      swimlanes.forEach((l) => {
        next[l.id] = true;
      });
      setCollapsedLanes(next);
    }
  };

  const handleDragStart = (e: React.DragEvent, cardId: string) => {
    e.dataTransfer.setData('text/plain', cardId);
    setDraggedCardId(cardId);
  };

  const handleDragOver = (e: React.DragEvent, laneId: string, stage: StageId) => {
    e.preventDefault();
    setHoverCell(`${laneId}-${stage}`);
  };

  const handleDrop = (e: React.DragEvent, targetLaneId: string, targetStage: StageId) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('text/plain') || draggedCardId;
    if (cardId) {
      setCards((prev) =>
        prev.map((c) =>
          c.id === cardId ? { ...c, laneId: targetLaneId, stage: targetStage } : c
        )
      );
      onCardMove?.(cardId, targetLaneId, targetStage);
    }
    setDraggedCardId(null);
    setHoverCell(null);
  };

  return (
    <div
      className={`w-full max-w-7xl mx-auto rounded-3xl bg-[#090A0E] text-white p-6 sm:p-8 select-none border border-surface/5 shadow-2xl ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6">
        <div className="space-y-1 text-left">
          <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white">
            {boardTitle}
          </h1>
          <p className="text-xs text-fg-subtle font-sans leading-relaxed">
            {boardSubtitle}
          </p>
        </div>

        {/* Collapse all button */}
        <button
          type="button"
          onClick={toggleCollapseAll}
          className="px-3.5 py-1.5 rounded-xl bg-[#14161E] hover:bg-[#1B1D27] border border-surface/10 text-xs font-medium text-fg-subtle transition-colors cursor-pointer self-start sm:self-auto"
        >
          {allCollapsed ? 'Expand all' : 'Collapse all'}
        </button>
      </div>

      {/* ================= COLUMN HEADERS ================= */}
      <div className="grid grid-cols-4 gap-4 px-3 pb-3 border-b border-surface/5 text-left">
        {stages.map((st) => {
          const totalInStage = cards.filter((c) => c.stage === st.id).length;
          return (
            <div key={st.id} className="flex items-center gap-2">
              <span className="text-xs font-bold text-white tracking-tight">
                {st.label}
              </span>
              <span className="text-[11px] font-mono text-fg-muted">
                {totalInStage}
              </span>
            </div>
          );
        })}
      </div>

      {/* ================= SWIMLANES CONTAINER ================= */}
      <div className="space-y-3 pt-4">
        {swimlanes.map((lane) => {
          const isCollapsed = collapsedLanes[lane.id];
          const laneCards = cards.filter((c) => c.laneId === lane.id);
          const shippedCount = laneCards.filter((c) => c.stage === 'shipped').length;
          const totalLaneCount = laneCards.length;

          return (
            <div
              key={lane.id}
              className="rounded-2xl bg-[#0F1117] border border-surface/5 overflow-hidden transition-all text-left"
            >
              {/* Lane Header Bar */}
              <div
                onClick={() => toggleLane(lane.id)}
                className="w-full flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-surface/[0.02] transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-fg-subtle">
                    {isCollapsed ? (
                      <ChevronRight className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-white tracking-tight">
                    {lane.name}
                  </span>
                  <span className="text-[11px] font-mono text-fg-muted pl-1">
                    {shippedCount}/{totalLaneCount} shipped
                  </span>
                </div>

                {/* Lead Avatar Pill */}
                <div className="w-6 h-6 rounded-full bg-surface/10 text-white font-mono text-[10px] font-bold flex items-center justify-center border border-surface/15">
                  {lane.leadAvatar}
                </div>
              </div>

              {/* Lane Grid Content */}
              {!isCollapsed && (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 p-3 border-t border-surface/[0.04]">
                  {stages.map((stage) => {
                    const cellCards = laneCards.filter((c) => c.stage === stage.id);
                    const cellKey = `${lane.id}-${stage.id}`;
                    const isCellHover = hoverCell === cellKey;

                    return (
                      <div
                        key={stage.id}
                        onDragOver={(e) => handleDragOver(e, lane.id, stage.id)}
                        onDrop={(e) => handleDrop(e, lane.id, stage.id)}
                        className={`min-h-[110px] rounded-xl p-2 flex flex-col gap-2 transition-all ${
                          isCellHover
                            ? 'bg-blue-950/20 border border-blue-500/40'
                            : 'bg-transparent border border-transparent'
                        }`}
                      >
                        {cellCards.map((card) => {
                          const isBeingDragged = draggedCardId === card.id;

                          return (
                            <div
                              key={card.id}
                              draggable
                              onDragStart={(e) => handleDragStart(e, card.id)}
                              onClick={() => onCardClick?.(card)}
                              className={`group relative rounded-xl bg-[#171922] p-3 border text-left cursor-grab active:cursor-grabbing transition-all duration-200 hover:translate-y-[-1px] ${
                                isBeingDragged
                                  ? 'opacity-40 border-dashed border-surface/40'
                                  : 'border-surface/5 hover:border-surface/20 hover:shadow-md'
                              }`}
                            >
                              {/* Ticket Header & Drag Handle */}
                              <div className="flex items-center justify-between pb-1.5">
                                <span className="text-[11px] font-mono text-fg-subtle group-hover:text-fg-subtle">
                                  {card.ticketKey}
                                </span>
                                <GripVertical className="w-3.5 h-3.5 text-fg-body opacity-40 group-hover:opacity-100 transition-opacity" />
                              </div>

                              {/* Title */}
                              <h4 className="text-xs font-medium text-slate-100 leading-snug pb-2.5">
                                {card.title}
                              </h4>

                              {/* Points Pill */}
                              <div className="flex items-center">
                                <span className="px-2 py-0.5 rounded-md bg-surface/[0.04] border border-surface/5 font-mono text-[10px] text-fg-subtle">
                                  {card.points} pts
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const SwimlaneKanbanBoard = WorkstreamsSwimlaneBoard;
export const MultiLaneProjectBoard = WorkstreamsSwimlaneBoard;
export const WorkstreamMatrixBoard = WorkstreamsSwimlaneBoard;

