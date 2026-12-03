import * as React from "react";
import { Check } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export interface Step {
  title: React.ReactNode;
  description?: React.ReactNode;
}

export interface StepperProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "onChange"> {
  steps: Step[];
  /** Zero-based index of the active step. Steps before it count as done. */
  current: number;
  orientation?: "horizontal" | "vertical";
  /** Makes completed steps clickable so people can go back. */
  onStepClick?: (index: number) => void;
}

export function Stepper({
  steps,
  current,
  orientation = "horizontal",
  onStepClick,
  className,
  ...props
}: StepperProps) {
  const vertical = orientation === "vertical";
  return (
    <ol
      className={cn(vertical ? "flex flex-col" : "flex w-full items-start", className)}
      aria-label="Progress"
      {...props}
    >
      {steps.map((step, i) => {
        const state = i < current ? "complete" : i === current ? "current" : "upcoming";
        const last = i === steps.length - 1;
        const clickable = !!onStepClick && state === "complete";
        const Marker = clickable ? "button" : "span";

        return (
          <li
            key={i}
            aria-current={state === "current" ? "step" : undefined}
            className={cn("relative", vertical ? "flex gap-4 pb-8 last:pb-0" : "flex flex-1 flex-col gap-3 last:flex-none")}
          >
            {!last && (
              <span
                aria-hidden
                className={cn(
                  "absolute bg-line",
                  vertical ? "bottom-0 left-[13px] top-8 w-px" : "left-9 right-2 top-[13px] h-px",
                )}
              >
                <span
                  className={cn(
                    "absolute inset-0 bg-primary transition-transform duration-500 ease-out-expo",
                    vertical ? "origin-top" : "origin-left",
                  )}
                  style={{ transform: state === "complete" ? "scale(1)" : vertical ? "scaleY(0)" : "scaleX(0)" }}
                />
              </span>
            )}
            <Marker
              {...(clickable ? { type: "button" as const, onClick: () => onStepClick?.(i) } : {})}
              className={cn(
                "relative z-10 grid size-7 shrink-0 place-items-center rounded-full font-mono text-xs transition-colors",
                state === "complete" && "bg-primary text-primary-fg",
                state === "current" && "bg-surface text-fg ring-[1.5px] ring-fg",
                state === "upcoming" && "bg-surface text-fg-subtle ring-1 ring-line-strong",
                clickable && "cursor-pointer hover:bg-primary-hover",
              )}
            >
              {state === "complete" ? <Check weight="bold" className="size-3.5" /> : i + 1}
              {clickable && <span className="sr-only">Go back to step {i + 1}</span>}
            </Marker>
            <div className={cn("flex flex-col gap-0.5", !vertical && "pr-4", vertical && "pt-1")}>
              <span className={cn("text-sm font-medium", state === "upcoming" ? "text-fg-muted" : "text-fg")}>
                {step.title}
              </span>
              {step.description && <span className="text-[13px] text-fg-muted">{step.description}</span>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
