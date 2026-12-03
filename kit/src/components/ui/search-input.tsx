import * as React from "react";
import { MagnifyingGlass, X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { Input, type InputProps } from "./input";
import { Kbd } from "./kbd";
import { Spinner } from "./spinner";

export interface SearchInputProps extends Omit<InputProps, "type" | "value" | "onChange"> {
  value: string;
  onValueChange: (value: string) => void;
  /** Shows a spinner in place of the clear button. */
  loading?: boolean;
  /** Keyboard hint shown while empty, e.g. "/" or "Ctrl K". */
  shortcut?: string;
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ value, onValueChange, loading, shortcut, className, placeholder = "Search", ...props }, ref) => (
    <div className={cn("relative w-full", className)}>
      <MagnifyingGlass
        weight="bold"
        aria-hidden
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-fg-muted"
      />
      <Input
        ref={ref}
        type="search"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && value) {
            e.preventDefault();
            onValueChange("");
          }
          props.onKeyDown?.(e);
        }}
        placeholder={placeholder}
        className="px-9 [&::-webkit-search-cancel-button]:appearance-none"
        {...props}
      />
      <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center">
        {loading ? (
          <Spinner size="xs" />
        ) : value ? (
          <button
            type="button"
            onClick={() => onValueChange("")}
            aria-label="Clear search"
            className="grid size-5 place-items-center rounded-[4px] text-fg-muted hover:bg-surface-hover hover:text-fg"
          >
            <X weight="bold" className="size-3" />
          </button>
        ) : shortcut ? (
          <Kbd>{shortcut}</Kbd>
        ) : null}
      </div>
    </div>
  ),
);
SearchInput.displayName = "SearchInput";
