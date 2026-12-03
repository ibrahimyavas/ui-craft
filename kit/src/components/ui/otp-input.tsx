import * as React from "react";
import { cn } from "@/lib/utils";

export interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  /** Called once every slot is filled. */
  onComplete?: (value: string) => void;
  length?: number;
  /** Visual gap after this many slots, e.g. 3 for "123 456". */
  groupSize?: number;
  /** Digits only by default. */
  pattern?: RegExp;
  invalid?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  className?: string;
  "aria-label"?: string;
}

/** One-time code input. Supports paste, arrow keys and backspace across slots. */
export function OtpInput({
  value,
  onChange,
  onComplete,
  length = 6,
  groupSize,
  pattern = /\d/,
  invalid,
  disabled,
  autoFocus,
  className,
  "aria-label": ariaLabel = "Verification code",
}: OtpInputProps) {
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);
  const chars = Array.from({ length }, (_, i) => value[i] ?? "");

  const focus = (i: number) => refs.current[Math.max(0, Math.min(i, length - 1))]?.focus();

  function commit(next: string) {
    const clean = next.slice(0, length);
    onChange(clean);
    if (clean.length === length && !clean.includes(" ")) onComplete?.(clean);
  }

  function onInput(i: number, raw: string) {
    const typed = [...raw].filter((c) => pattern.test(c));
    if (!typed.length) return;
    if (typed.length > 1) {
      // Paste or autofill into one slot: spread from here.
      const next = (value.slice(0, i) + typed.join("")).slice(0, length);
      commit(next);
      focus(next.length);
      return;
    }
    const next = (value.slice(0, i) + typed[0] + value.slice(i + 1)).slice(0, length);
    commit(next);
    focus(i + 1);
  }

  function onKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (chars[i]) commit(value.slice(0, i) + value.slice(i + 1));
      else if (i > 0) {
        commit(value.slice(0, i - 1) + value.slice(i));
        focus(i - 1);
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focus(i - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      focus(i + 1);
    }
  }

  return (
    <div role="group" aria-label={ariaLabel} className={cn("flex items-center gap-2", className)}>
      {chars.map((ch, i) => (
        <React.Fragment key={i}>
          {groupSize && i > 0 && i % groupSize === 0 && <span aria-hidden className="h-px w-3 bg-line-strong" />}
          <input
            ref={(el) => {
              refs.current[i] = el;
            }}
            value={ch}
            inputMode={pattern.source === "\\d" ? "numeric" : "text"}
            autoComplete={i === 0 ? "one-time-code" : "off"}
            autoFocus={autoFocus && i === 0}
            disabled={disabled}
            aria-label={`Character ${i + 1} of ${length}`}
            aria-invalid={invalid || undefined}
            // The slot already holds `ch`; strip it so only the newly typed text remains.
            onChange={(e) => onInput(i, ch ? e.target.value.replace(ch, "") || e.target.value : e.target.value)}
            onKeyDown={(e) => onKeyDown(i, e)}
            onFocus={(e) => {
              // Never leave a gap: jump to the first empty slot.
              if (i > value.length) focus(value.length);
              else e.target.select();
            }}
            className={cn(
              "size-11 rounded-md border border-line bg-surface text-center font-mono text-lg text-fg caret-transparent",
              "transition-[border-color,box-shadow] duration-150 hover:border-line-strong",
              "focus-visible:border-fg-muted focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring",
              "disabled:opacity-50 aria-[invalid=true]:border-ink-red/50",
              ch && "border-line-strong",
            )}
          />
        </React.Fragment>
      ))}
    </div>
  );
}
