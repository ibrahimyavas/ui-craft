// ui-craft: searchable single select (combobox). Written for the kit after the combobox pattern
// in Origin UI / coss.com ui and shadcn/ui (both MIT): Radix Popover + cmdk, kit tokens and field styling.
import * as React from "react";
import { CaretUpDown, Check } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { fieldBase } from "./input";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./command";

export interface ComboboxOption {
  value: string;
  label: string;
  /** Second line in the list, e.g. a code or region. */
  description?: string;
  /** Extra words to match when searching. */
  keywords?: string[];
  disabled?: boolean;
}

export interface ComboboxProps {
  options?: ComboboxOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  /** Clicking the selected option clears the value. */
  clearable?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  id?: string;
  "aria-label"?: string;
  className?: string;
}

const DEFAULT_OPTIONS: ComboboxOption[] = [
  { value: "ist", label: "İstanbul", description: "34" },
  { value: "ank", label: "Ankara", description: "06" },
  { value: "izm", label: "İzmir", description: "35" },
  { value: "bur", label: "Bursa", description: "16" },
  { value: "ant", label: "Antalya", description: "07" },
  { value: "esk", label: "Eskişehir", description: "26" },
];

export const Combobox = React.forwardRef<HTMLButtonElement, ComboboxProps>(
  (
    {
      options = DEFAULT_OPTIONS,
      value: valueProp,
      defaultValue = null,
      onValueChange,
      placeholder = "Şehir seç",
      searchPlaceholder = "Ara",
      emptyText = "Sonuç yok",
      clearable = true,
      disabled,
      invalid,
      id,
      className,
      ...aria
    },
    ref,
  ) => {
    const [open, setOpen] = React.useState(false);
    const [inner, setInner] = React.useState<string | null>(defaultValue);
    const value = valueProp !== undefined ? valueProp : inner;
    const selected = options.find((o) => o.value === value);

    const choose = (next: string) => {
      const v = clearable && next === value ? null : next;
      if (valueProp === undefined) setInner(v);
      onValueChange?.(v);
      setOpen(false);
    };

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild disabled={disabled}>
          <button
            ref={ref}
            id={id}
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-invalid={invalid || undefined}
            aria-label={aria["aria-label"]}
            className={cn(fieldBase, "flex h-9 items-center justify-between gap-2 px-3 text-left", className)}
          >
            <span className={cn("truncate", !selected && "text-fg-subtle")}>{selected ? selected.label : placeholder}</span>
            <CaretUpDown aria-hidden className="size-4 shrink-0 text-fg-muted" />
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] min-w-56 p-0">
          <Command>
            <CommandInput placeholder={searchPlaceholder} />
            <CommandList className="max-h-72 overflow-y-auto p-1">
              <CommandEmpty className="py-6 text-center text-sm text-fg-muted">{emptyText}</CommandEmpty>
              <CommandGroup>
                {options.map((o) => (
                  <CommandItem
                    key={o.value}
                    value={o.value}
                    // Turkish-aware: "İstanbul".toLowerCase() is "i̇stanbul" (dotted), so also index the tr-lowercased label.
                    keywords={[o.label, o.label.toLocaleLowerCase("tr"), ...(o.description ? [o.description] : []), ...(o.keywords ?? [])]}
                    disabled={o.disabled}
                    onSelect={() => choose(o.value)}
                  >
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate">{o.label}</span>
                      {o.description ? <span className="truncate font-mono text-xs text-fg-subtle">{o.description}</span> : null}
                    </span>
                    <Check aria-hidden weight="bold" className={cn("ml-auto", o.value === value ? "opacity-100" : "opacity-0")} />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    );
  },
);
Combobox.displayName = "Combobox";
