import * as React from "react";
import { CaretDown, Check } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { FONTS, FONT_CATEGORIES, fontStack, getFont, googleFontsUrl, type FontCategory } from "@/lib/fonts";
import { fieldBase } from "./input";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./command";

let previewLoaded = false;
/** One stylesheet with every font, so the list can preview each name in its own face. */
function loadPreviews() {
  if (previewLoaded || typeof document === "undefined") return;
  previewLoaded = true;
  const url = googleFontsUrl(FONTS.map((f) => f.id));
  if (!url) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = url;
  document.head.appendChild(link);
}

export interface FontPickerProps {
  value: string;
  onChange: (id: string) => void;
  /** Limit and order the categories shown. */
  categories?: FontCategory[];
  id?: string;
  className?: string;
  "aria-label"?: string;
}

/** Searchable font list grouped by category, each name set in its own typeface. */
export function FontPicker({ value, onChange, categories, id, className, ...props }: FontPickerProps) {
  const [open, setOpen] = React.useState(false);
  const current = getFont(value);
  const cats = (categories ?? FONT_CATEGORIES.map((c) => c.id)).map((c) => FONT_CATEGORIES.find((x) => x.id === c)!);

  return (
    <Popover
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (o) loadPreviews();
      }}
    >
      <PopoverTrigger asChild>
        <button id={id} type="button" aria-label={props["aria-label"]} className={cn(fieldBase, "flex h-9 items-center justify-between gap-2 px-3 text-left", className)}>
          <span className="truncate" style={{ fontFamily: fontStack(current.id) }}>
            {current.family}
          </span>
          <CaretDown weight="bold" className="size-3.5 shrink-0 text-fg-muted" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] min-w-64 p-0">
        <Command>
          <CommandInput placeholder="Search fonts" />
          <CommandList className="max-h-72">
            <CommandEmpty>No font by that name.</CommandEmpty>
            {cats.map((cat) => (
              <CommandGroup key={cat.id} heading={cat.label}>
                {FONTS.filter((f) => f.category === cat.id).map((f) => (
                  <CommandItem
                    key={f.id}
                    value={`${f.family} ${f.category}`}
                    onSelect={() => {
                      onChange(f.id);
                      setOpen(false);
                    }}
                  >
                    <span className="flex-1 truncate text-[15px] text-fg" style={{ fontFamily: fontStack(f.id) }}>
                      {f.family}
                    </span>
                    {f.bundled && <span className="font-mono text-[10px] uppercase tracking-wide text-fg-subtle">bundled</span>}
                    {f.id === value && <Check weight="bold" className="!text-fg" />}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
