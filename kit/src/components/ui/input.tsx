import * as React from "react";
import { cn } from "@/lib/utils";

/** Shared field styling for Input, Textarea and the Select trigger. */
export const fieldBase = [
  "w-full rounded-md border border-line bg-surface text-sm text-fg placeholder:text-fg-subtle",
  "transition-[border-color,box-shadow] duration-150",
  "hover:border-line-strong focus-visible:border-fg-muted focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring",
  "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60",
  "aria-[invalid=true]:border-ink-red/50 aria-[invalid=true]:focus-visible:ring-tint-red",
].join(" ");

const sizes = {
  sm: "h-8 px-2.5 text-[13px]",
  md: "h-9 px-3",
  lg: "h-11 px-3.5 text-[15px]",
};

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Marks the field invalid (sets aria-invalid). */
  invalid?: boolean;
  inputSize?: keyof typeof sizes;
  /** Icon or text inside the field, before the value. */
  leftIcon?: React.ReactNode;
  /** Icon, unit or button inside the field, after the value. */
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", invalid, inputSize = "md", leftIcon, rightIcon, ...props }, ref) => {
    const input = (
      <input
        ref={ref}
        type={type}
        aria-invalid={invalid || props["aria-invalid"]}
        className={cn(
          fieldBase,
          sizes[inputSize],
          "file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-fg",
          leftIcon && "pl-9",
          rightIcon && "pr-9",
          !(leftIcon || rightIcon) && className,
        )}
        {...props}
      />
    );
    if (!leftIcon && !rightIcon) return input;
    return (
      <div className={cn("relative w-full", className)}>
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 top-1/2 flex -translate-y-1/2 items-center text-fg-muted [&_svg]:size-4">
            {leftIcon}
          </span>
        )}
        {input}
        {rightIcon && (
          <span className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center text-fg-muted [&_svg]:size-4">{rightIcon}</span>
        )}
      </div>
    );
  },
);
Input.displayName = "Input";
