// ui-craft: free-text tags inside one field. Written for the kit after the tag-input pattern in
// Origin UI / coss.com ui (MIT): Enter or comma adds, Backspace on empty removes the last tag,
// paste splits on commas/new lines, duplicates and empty tags are ignored.
import * as React from "react";
import { X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { fieldBase } from "./input";

export interface TagInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange"> {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  /** Maximum number of tags. */
  max?: number;
  /** Normalise each tag before adding (default: trim). */
  transform?: (raw: string) => string;
  /** Case-insensitive duplicate check (Turkish-aware). */
  caseInsensitive?: boolean;
  invalid?: boolean;
  /** Accessible name prefix for remove buttons: "<removeLabel> <tag>". */
  removeLabel?: string;
}

export const TagInput = React.forwardRef<HTMLInputElement, TagInputProps>(
  (
    {
      value: valueProp,
      defaultValue = ["tasarım", "react"],
      onValueChange,
      max,
      transform = (s) => s.trim(),
      caseInsensitive = true,
      invalid,
      disabled,
      removeLabel = "Kaldır",
      placeholder = "Etiket ekle",
      className,
      onKeyDown,
      onPaste,
      onBlur,
      ...props
    },
    ref,
  ) => {
    const [inner, setInner] = React.useState<string[]>(defaultValue);
    const tags = valueProp ?? inner;
    const [draft, setDraft] = React.useState("");
    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const key = (t: string) => (caseInsensitive ? t.toLocaleLowerCase("tr") : t);
    const set = (next: string[]) => {
      if (valueProp === undefined) setInner(next);
      onValueChange?.(next);
    };
    const add = (raws: string[]) => {
      const next = [...tags];
      for (const raw of raws) {
        const t = transform(raw);
        if (!t || next.some((x) => key(x) === key(t))) continue;
        if (max !== undefined && next.length >= max) break;
        next.push(t);
      }
      if (next.length !== tags.length) set(next);
    };
    const remove = (i: number) => {
      set(tags.filter((_, j) => j !== i));
      inputRef.current?.focus();
    };
    const full = max !== undefined && tags.length >= max;

    return (
      <div
        className={cn(fieldBase, "flex min-h-9 flex-wrap items-center gap-1.5 px-2 py-1.5 focus-within:border-fg-muted focus-within:ring-4 focus-within:ring-ring", className)}
        aria-invalid={invalid || undefined}
        onClick={() => inputRef.current?.focus()}
      >
        {tags.map((t, i) => (
          <span key={`${t}-${i}`} className="inline-flex h-6 items-center gap-1 rounded-sm bg-canvas-subtle pl-2 pr-1 text-xs text-fg">
            {t}
            <button
              type="button"
              aria-label={`${removeLabel} ${t}`}
              disabled={disabled}
              onClick={(e) => { e.stopPropagation(); remove(i); }}
              className="flex size-4 items-center justify-center rounded-sm text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg [&_svg]:size-3"
            >
              <X weight="bold" />
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          value={draft}
          disabled={disabled || full}
          placeholder={full ? undefined : placeholder}
          onChange={(e) => {
            // Split on commas in the text itself (not on keydown): mobile keyboards often report
            // the comma key as "Unidentified", and IME/insertText input fires no key events at all.
            const v = e.target.value;
            if (/[,\n]/.test(v)) {
              const parts = v.split(/[,\n]/);
              const rest = parts.pop() ?? "";
              add(parts);
              setDraft(rest);
            } else setDraft(v);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && draft.trim()) {
              e.preventDefault();
              add([draft]);
              setDraft("");
            } else if (e.key === "Backspace" && !draft && tags.length) {
              e.preventDefault();
              remove(tags.length - 1);
            }
            onKeyDown?.(e);
          }}
          onPaste={(e) => {
            const text = e.clipboardData.getData("text");
            if (/[,\n]/.test(text)) {
              e.preventDefault();
              add(text.split(/[,\n]/));
            }
            onPaste?.(e);
          }}
          onBlur={(e) => {
            if (draft.trim()) { add([draft]); setDraft(""); }
            onBlur?.(e);
          }}
          className="h-6 min-w-24 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-fg-subtle"
          {...props}
        />
      </div>
    );
  },
);
TagInput.displayName = "TagInput";
