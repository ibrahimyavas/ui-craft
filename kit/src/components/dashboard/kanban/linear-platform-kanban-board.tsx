// Ported from MyUILibrary (LinearPlatformKanbanBoard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Plus, GripVertical, MessageSquare, Paperclip } from "@/lib/icons";

export type ColumnStatus = 'backlog' | 'in_progress' | 'in_review' | 'done';

export interface KanbanCardItem {
  id: string;
  ticketKey: string; // e.g. "HAL-241"
  title: string;
  category: string; // e.g. "Billing", "API", "Platform", "Identity", "Growth"
  status: ColumnStatus;
  assignee: string; // e.g. "AR", "SA", "WC", "PN", "MS"
  commentsCount?: number;
  attachmentsCount?: number;
}

export interface KanbanColumnDef {
  id: ColumnStatus;
  label: string;
  limit?: number;
}

export interface LinearPlatformKanbanBoardProps {
  boardTitle?: string;
  boardSubtitle?: string;
  members?: string[];
  initialCards?: KanbanCardItem[];
  onCardMove?: (cardId: string, newStatus: ColumnStatus) => void;
  onCardClick?: (card: KanbanCardItem) => void;
  className?: string;
}

export const DEFAULT_COLUMNS: KanbanColumnDef[] = [
  { id: 'backlog', label: 'Backlog' },
  { id: 'in_progress', label: 'In progress', limit: 4 },
  { id: 'in_review', label: 'In review', limit: 3 },
  { id: 'done', label: 'Done' },
];

export const DEFAULT_MEMBERS = ['AR', 'PN', 'MS', 'WC'];

export const DEFAULT_CARDS: KanbanCardItem[] = [
  // Backlog
  {
    id: 'c1',
    ticketKey: 'HAL-241',
    title: 'Retry billing webhooks that fail on timeout',
    category: 'Billing',
    status: 'backlog',
    assignee: 'AR',
    commentsCount: 4,
    attachmentsCount: 1,
  },
  {
    id: 'c2',
    ticketKey: 'HAL-229',
    title: 'Deprecate the v1 usage endpoint',
    category: 'API',
    status: 'backlog',
    assignee: 'SA',
    commentsCount: 1,
  },
  {
    id: 'c3',
    ticketKey: 'HAL-214',
    title: 'Backfill workspace regions for EU tenants',
    category: 'Platform',
    status: 'backlog',
    assignee: 'WC',
  },
  // In Progress
  {
    id: 'c4',
    ticketKey: 'HAL-238',
    title: 'Seat count drifts after a downgrade',
    category: 'Billing',
    status: 'in_progress',
    assignee: 'PN',
    commentsCount: 2,
  },
  {
    id: 'c5',
    ticketKey: 'HAL-221',
    title: 'Cache invalidation on role change is slow',
    category: 'Platform',
    status: 'in_progress',
    assignee: 'MS',
    commentsCount: 8,
  },
  {
    id: 'c6',
    ticketKey: 'HAL-233',
    title: 'Add SCIM group mapping to the admin console',
    category: 'Identity',
    status: 'in_progress',
    assignee: 'WC',
    commentsCount: 6,
    attachmentsCount: 2,
  },
  // In Review
  {
    id: 'c7',
    ticketKey: 'HAL-236',
    title: 'Audit log export times out past 90 days',
    category: 'Platform',
    status: 'in_review',
    assignee: 'MS',
    attachmentsCount: 3,
  },
  {
    id: 'c8',
    ticketKey: 'HAL-208',
    title: 'Rotate signing keys without downtime',
    category: 'Identity',
    status: 'in_review',
    assignee: 'SA',
    commentsCount: 5,
    attachmentsCount: 1,
  },
  // Done
  {
    id: 'c9',
    ticketKey: 'HAL-226',
    title: 'Rework the empty state on first workspace',
    category: 'Growth',
    status: 'done',
    assignee: 'AR',
    commentsCount: 3,
    attachmentsCount: 1,
  },
  {
    id: 'c10',
    ticketKey: 'HAL-217',
    title: 'Ship the invoice PDF redesign',
    category: 'Billing',
    status: 'done',
    assignee: 'PN',
    commentsCount: 2,
    attachmentsCount: 4,
  },
];

export const LinearPlatformKanbanBoard: React.FC<LinearPlatformKanbanBoardProps> = ({
  boardTitle = 'Platform board',
  boardSubtitle = '10 open items. Drag a card, or focus one and press space to move it with the arrow keys.',
  members = DEFAULT_MEMBERS,
  initialCards = DEFAULT_CARDS,
  onCardMove,
  onCardClick,
  className = '',
}) => {
  const [cards, setCards] = useState<KanbanCardItem[]>(initialCards);
  const [selectedMember, setSelectedMember] = useState<string | null>(null);
  const [draggedCardId, setDraggedCardId] = useState<string | null>(null);
  const [activeDropColumn, setActiveDropColumn] = useState<ColumnStatus | null>(null);

  const handleDragStart = (e: React.DragEvent, cardId: string) => {
    e.dataTransfer.setData('text/plain', cardId);
    setDraggedCardId(cardId);
  };

  const handleDragOver = (e: React.DragEvent, columnId: ColumnStatus) => {
    e.preventDefault();
    if (activeDropColumn !== columnId) {
      setActiveDropColumn(columnId);
    }
  };

  const handleDrop = (e: React.DragEvent, targetColumn: ColumnStatus) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('text/plain') || draggedCardId;
    if (cardId) {
      setCards((prev) =>
        prev.map((card) =>
          card.id === cardId ? { ...card, status: targetColumn } : card
        )
      );
      onCardMove?.(cardId, targetColumn);
    }
    setDraggedCardId(null);
    setActiveDropColumn(null);
  };

  const handleAddQuickCard = (columnId: ColumnStatus) => {
    const newId = `c${Date.now()}`;
    const newTicketNum = 240 + Math.floor(Math.random() * 50);
    const newCard: KanbanCardItem = {
      id: newId,
      ticketKey: `HAL-${newTicketNum}`,
      title: 'New fast-track task item',
      category: 'Platform',
      status: columnId,
      assignee: members[0] || 'AR',
      commentsCount: 0,
    };
    setCards((prev) => [...prev, newCard]);
  };

  const filteredCards = selectedMember
    ? cards.filter((c) => c.assignee === selectedMember)
    : cards;

  const totalOpenCount = cards.filter((c) => c.status !== 'done').length;

  return (
    <div
      className={`w-full max-w-7xl mx-auto rounded-3xl bg-[#090A0E] text-white p-6 sm:p-8 select-none border border-surface/5 shadow-2xl ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-surface/5">
        <div className="space-y-1 text-left">
          <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <span>{boardTitle}</span>
          </h1>
          <p className="text-xs text-fg-subtle font-sans leading-relaxed">
            {totalOpenCount} open items. {boardSubtitle.split('. ')[1] || 'Drag a card between columns.'}
          </p>
        </div>

        {/* Member Filter Pills */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto bg-black/40 p-1 rounded-xl border border-surface/10">
          <button
            type="button"
            onClick={() => setSelectedMember(null)}
            className={`px-2 py-1 rounded-lg text-[11px] font-mono transition-all cursor-pointer ${
              selectedMember === null
                ? 'bg-surface text-fg font-bold shadow-xs'
                : 'text-fg-subtle hover:text-white'
            }`}
          >
            All
          </button>
          {members.map((m) => {
            const isSelected = selectedMember === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setSelectedMember(isSelected ? null : m)}
                className={`w-7 h-7 rounded-lg text-[11px] font-mono font-bold flex items-center justify-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-surface text-fg ring-2 ring-surface/50 shadow-xs'
                    : 'text-fg-subtle hover:text-white bg-surface/5 hover:bg-surface/10'
                }`}
                title={`Filter by ${m}`}
              >
                {m}
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= 4 KANBAN COLUMNS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 pt-6 items-start">
        {DEFAULT_COLUMNS.map((col) => {
          const colCards = filteredCards.filter((c) => c.status === col.id);
          const isOver = activeDropColumn === col.id;

          return (
            <div
              key={col.id}
              onDragOver={(e) => handleDragOver(e, col.id)}
              onDrop={(e) => handleDrop(e, col.id)}
              className={`flex flex-col rounded-2xl bg-[#101217] border transition-all p-3 sm:p-3.5 min-h-[500px] ${
                isOver
                  ? 'border-blue-500/60 bg-blue-950/10'
                  : 'border-surface/5 hover:border-surface/10'
              }`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 px-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-bold text-white">
                    {col.label}
                  </span>
                  <span className="text-[11px] font-mono text-fg-muted">
                    {col.limit ? `${colCards.length}/${col.limit}` : colCards.length}
                  </span>
                </div>

                {/* Plus add button */}
                <button
                  type="button"
                  onClick={() => handleAddQuickCard(col.id)}
                  title="Add card"
                  className="w-5 h-5 rounded-md flex items-center justify-center text-fg-subtle hover:text-white hover:bg-surface/10 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Card List */}
              <div className="space-y-2.5 flex-1">
                {colCards.map((card) => {
                  const isBeingDragged = draggedCardId === card.id;

                  return (
                    <div
                      key={card.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, card.id)}
                      onClick={() => onCardClick?.(card)}
                      className={`group relative rounded-xl bg-[#171922] p-3.5 border text-left cursor-grab active:cursor-grabbing transition-all duration-200 hover:translate-y-[-1px] ${
                        isBeingDragged
                          ? 'opacity-40 border-dashed border-surface/40'
                          : 'border-surface/5 hover:border-surface/20 hover:shadow-lg'
                      }`}
                    >
                      {/* Top Ticket ID & Drag Handle */}
                      <div className="flex items-center justify-between pb-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-fg-muted" />
                          <span className="text-[11px] font-mono text-fg-subtle group-hover:text-fg-subtle">
                            {card.ticketKey}
                          </span>
                        </div>

                        <GripVertical className="w-3.5 h-3.5 text-fg-body opacity-40 group-hover:opacity-100 transition-opacity" />
                      </div>

                      {/* Card Title */}
                      <h4 className="text-xs sm:text-[13px] font-medium text-slate-100 leading-snug pb-3">
                        {card.title}
                      </h4>

                      {/* Footer Row: Tag, Comments, Attachments, Assignee */}
                      <div className="flex items-center justify-between pt-1 border-t border-surface/[0.04] text-[11px]">
                        <div className="flex items-center gap-2 text-fg-subtle">
                          {/* Category Tag */}
                          <span className="px-2 py-0.5 rounded-md bg-surface/[0.04] border border-surface/5 text-[10px] text-fg-subtle font-medium">
                            {card.category}
                          </span>

                          {/* Comments */}
                          {card.commentsCount !== undefined && card.commentsCount > 0 && (
                            <div className="flex items-center gap-1">
                              <MessageSquare className="w-3 h-3 text-fg-muted" />
                              <span className="font-mono text-[10px]">{card.commentsCount}</span>
                            </div>
                          )}

                          {/* Attachments */}
                          {card.attachmentsCount !== undefined && card.attachmentsCount > 0 && (
                            <div className="flex items-center gap-1">
                              <Paperclip className="w-3 h-3 text-fg-muted" />
                              <span className="font-mono text-[10px]">{card.attachmentsCount}</span>
                            </div>
                          )}
                        </div>

                        {/* Assignee Avatar Pill */}
                        <div className="w-5 h-5 rounded-full bg-surface/10 text-white font-mono text-[9px] font-bold flex items-center justify-center border border-surface/15">
                          {card.assignee}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {colCards.length === 0 && (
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
export const PlatformKanbanBoard = LinearPlatformKanbanBoard;
export const LinearTaskBoard = LinearPlatformKanbanBoard;
export const AgileSprintBoard = LinearPlatformKanbanBoard;
export const ProjectKanbanBoard = LinearPlatformKanbanBoard;

