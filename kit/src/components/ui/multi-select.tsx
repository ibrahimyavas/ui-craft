import * as React from "react";
import { CaretDown, Check, X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { fieldBase } from "./input";
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "./popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./command";

export interface MultiSelectOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface MultiSelectProps {
  options: MultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  /** Chips shown in the field before collapsing into "+N". */
  maxShown?: number;
  /** Maximum number of selections. */
  max?: number;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  id?: string;
}

export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  emptyText = "Nothing matches that.",
  maxShown = 3,
  max,
  disabled,
  invalid,
  className,
  id,
}: MultiSelectProps) {
  const [open, setOpen] = React.useState(false);
  const selected = value.map((v) => options.find((o) => o.value === v)).filter(Boolean) as MultiSelectOption[];
  const atMax = max !== undefined && value.length >= max;

  const toggle = (v: string) =>
    onChange(value.includes(v) ? value.filter((x) => x !== v) : atMax ? value : [...value, v]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <div
          aria-invalid={invalid || undefined}
          className={cn(
            fieldBase,
            "flex min-h-9 flex-wrap items-center gap-1 p-1 pl-1.5",
            disabled && "pointer-events-none opacity-60",
            open && "border-fg-muted ring-4 ring-ring",
            className,
          )}
        >
          {selected.slice(0, maxShown).map((o) => (
            <span
              key={o.value}
              className="inline-flex h-6 items-center gap-1 rounded-[4px] bg-canvas-subtle pl-2 pr-1 text-[13px] text-fg ring-1 ring-inset ring-line"
            >
              {o.label}
              <button
                type="button"
                onClick={() => toggle(o.value)}
                aria-label={`Remove ${o.label}`}
                className="grid size-4 place-items-center rounded-[3px] text-fg-muted hover:bg-surface-hover hover:text-fg"
              >
                <X weight="bold" className="size-2.5" />
              </button>
            </span>
          ))}
          {selected.length > maxShown && (
            <span className="px-1 font-mono text-xs text-fg-muted">+{selected.length - maxShown}</span>
          )}
          <PopoverTrigger asChild>
            <button
              id={id}
              type="button"
              disabled={disabled}
              className="flex h-7 min-w-16 flex-1 items-center justify-between gap-2 rounded-[4px] pl-1.5 pr-1.5 text-left text-sm outline-none"
            >
              <span className={cn("truncate", selected.length ? "sr-only" : "text-fg-subtle")}>
                {selected.length ? `${selected.length} selected, edit` : placeholder}
              </span>
              <CaretDown weight="bold" className="ml-auto size-3.5 shrink-0 text-fg-muted" />
            </button>
          </PopoverTrigger>
        </div>
      </PopoverAnchor>
      <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] min-w-64 p-0">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((o) => {
                const checked = value.includes(o.value);
                return (
                  <CommandItem
                    key={o.value}
                    value={`${o.label} ${o.value}`}
                    disabled={o.disabled || (!checked && atMax)}
                    onSelect={() => toggle(o.value)}
                    className="h-auto min-h-9 py-1.5"
                  >
                    <span
                      className={cn(
                        "grid size-4 shrink-0 place-items-center rounded-[4px] border",
                        checked ? "border-primary bg-primary text-primary-fg" : "border-line-strong",
                      )}
                    >
                      {checked && <Check weight="bold" className="!size-3 !text-primary-fg" />}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate">{o.label}</span>
                      {o.description && <span className="truncate text-xs text-fg-muted">{o.description}</span>}
                    </span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
          {value.length > 0 && (
            <div className="flex items-center justify-between border-t border-line px-3 py-2 text-[13px]">
              <span className="text-fg-muted">
                {value.length}
                {max ? ` of ${max}` : ""} selected
              </span>
              <button type="button" onClick={() => onChange([])} className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">
                Clear
              </button>
            </div>
          )}
        </Command>
      </PopoverContent>
    </Popover>
  );
}
