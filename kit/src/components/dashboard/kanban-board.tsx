import * as React from "react";
import { ArrowRight, CalendarBlank, DotsThree, Plus } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface KanbanCard {
  id: string;
  title: string;
  tag?: { label: string; tone?: BadgeProps["tone"] };
  assignee?: string;
  due?: string;
  /** Small mono text, e.g. an issue key. */
  meta?: string;
}

export interface KanbanColumn {
  id: string;
  title: string;
  cards: KanbanCard[];
  /** Work-in-progress limit; the count turns red past it. */
  limit?: number;
}

export interface KanbanBoardProps {
  columns: KanbanColumn[];
  onChange: (columns: KanbanColumn[]) => void;
  onAddCard?: (columnId: string) => void;
  className?: string;
}

function move(columns: KanbanColumn[], cardId: string, toColumn: string, toIndex: number) {
  let card: KanbanCard | undefined;
  const without = columns.map((c) => {
    const i = c.cards.findIndex((k) => k.id === cardId);
    if (i === -1) return c;
    card = c.cards[i];
    return { ...c, cards: c.cards.filter((k) => k.id !== cardId) };
  });
  if (!card) return columns;
  return without.map((c) => {
    if (c.id !== toColumn) return c;
    const cards = [...c.cards];
    cards.splice(Math.min(toIndex, cards.length), 0, card!);
    return { ...c, cards };
  });
}

/**
 * Drag cards between columns. Every card also has a "Move to" menu,
 * so the board works without a mouse.
 */
export function KanbanBoard({ columns, onChange, onAddCard, className }: KanbanBoardProps) {
  const [dragging, setDragging] = React.useState<string | null>(null);
  const [target, setTarget] = React.useState<{ column: string; index: number } | null>(null);

  function onDragOver(e: React.DragEvent, column: KanbanColumn, list: HTMLElement) {
    e.preventDefault();
    const cards = Array.from(list.querySelectorAll<HTMLElement>("[data-card]"));
    let index = cards.length;
    for (let i = 0; i < cards.length; i++) {
      const r = cards[i].getBoundingClientRect();
      if (e.clientY < r.top + r.height / 2) {
        index = i;
        break;
      }
    }
    if (target?.column !== column.id || target.index !== index) setTarget({ column: column.id, index });
  }

  function drop() {
    if (dragging && target) {
      // Indices count the dragged card itself when it stays in the same column.
      const from = columns.find((c) => c.cards.some((k) => k.id === dragging));
      const oldIndex = from?.cards.findIndex((k) => k.id === dragging) ?? -1;
      const index = from?.id === target.column && oldIndex < target.index ? target.index - 1 : target.index;
      onChange(move(columns, dragging, target.column, index));
    }
    setDragging(null);
    setTarget(null);
  }

  return (
    <div className={cn("flex gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]", className)}>
      {columns.map((col) => {
        const over = col.limit !== undefined && col.cards.length > col.limit;
        return (
          <section
            key={col.id}
            aria-label={col.title}
            className={cn(
              "flex w-72 shrink-0 flex-col rounded-xl border border-line bg-canvas-subtle transition-colors",
              target?.column === col.id && "border-line-strong bg-surface-hover",
            )}
          >
            <header className="flex items-center gap-2 px-3.5 pb-2 pt-3">
              <h3 className="text-[13px] font-medium text-fg">{col.title}</h3>
              <span className={cn("font-mono text-[11px] tabular-nums", over ? "text-ink-red" : "text-fg-subtle")}>
                {col.cards.length}
                {col.limit !== undefined && `/${col.limit}`}
              </span>
              {onAddCard && (
                <Button variant="ghost" size="icon-sm" className="ml-auto size-7" aria-label={`Add card to ${col.title}`} onClick={() => onAddCard(col.id)}>
                  <Plus weight="bold" />
                </Button>
              )}
            </header>
            <ol
              className="flex min-h-24 flex-1 flex-col gap-2 px-2 pb-2"
              onDragOver={(e) => onDragOver(e, col, e.currentTarget)}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setTarget(null);
              }}
              onDrop={drop}
            >
              {col.cards.map((card, i) => (
                <React.Fragment key={card.id}>
                  {target?.column === col.id && target.index === i && <DropLine />}
                  <li
                    data-card
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.effectAllowed = "move";
                      setDragging(card.id);
                    }}
                    onDragEnd={() => {
                      setDragging(null);
                      setTarget(null);
                    }}
                    className={cn(
                      "group flex cursor-grab flex-col gap-3 rounded-lg border border-line bg-surface p-3 transition-[opacity,box-shadow] hover:shadow-soft active:cursor-grabbing",
                      dragging === card.id && "opacity-40",
                    )}
                  >
                    <div className="flex items-start gap-2">
                      <p className="flex-1 text-sm leading-snug text-fg">{card.title}</p>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button
                            type="button"
                            aria-label={`Actions for ${card.title}`}
                            className="-mr-1 -mt-0.5 grid size-6 shrink-0 place-items-center rounded-md text-fg-subtle opacity-0 transition-opacity hover:bg-surface-hover hover:text-fg focus-visible:opacity-100 group-hover:opacity-100 data-[state=open]:opacity-100"
                          >
                            <DotsThree weight="bold" className="size-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Move to</DropdownMenuLabel>
                          {columns
                            .filter((c) => c.id !== col.id)
                            .map((c) => (
                              <DropdownMenuItem key={c.id} onSelect={() => onChange(move(columns, card.id, c.id, c.cards.length))}>
                                <ArrowRight weight="bold" /> {c.title}
                              </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    {(card.tag || card.assignee || card.due || card.meta) && (
                      <div className="flex items-center gap-2">
                        {card.meta && <span className="font-mono text-[11px] text-fg-subtle">{card.meta}</span>}
                        {card.tag && <Badge tone={card.tag.tone}>{card.tag.label}</Badge>}
                        <span className="ml-auto flex items-center gap-2">
                          {card.due && (
                            <span className="flex items-center gap-1 font-mono text-[11px] text-fg-muted">
                              <CalendarBlank weight="bold" className="size-3" />
                              {card.due}
                            </span>
                          )}
                          {card.assignee && <Avatar name={card.assignee} size="xs" />}
                        </span>
                      </div>
                    )}
                  </li>
                </React.Fragment>
              ))}
              {target?.column === col.id && target.index === col.cards.length && <DropLine />}
              {col.cards.length === 0 && target?.column !== col.id && (
                <li className="grid flex-1 place-items-center rounded-lg border border-dashed border-line-strong py-6 text-[13px] text-fg-subtle">
                  Drop cards here
                </li>
              )}
            </ol>
          </section>
        );
      })}
    </div>
  );
}

function DropLine() {
  return <li aria-hidden className="-my-1 h-0.5 rounded-full bg-fg" />;
}
