import * as React from "react";
import { cn } from "@/lib/utils";

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons or links. */
  actions?: React.ReactNode;
  /** Dashed outline, for use inside a page rather than a card. */
  bordered?: boolean;
}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ icon, title, description, actions, bordered, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex flex-col items-center px-6 py-14 text-center sm:py-20",
        bordered && "rounded-xl border border-dashed border-line-strong",
        className,
      )}
      {...props}
    >
      {icon && (
        <div className="relative mb-6 grid size-12 place-items-center rounded-lg border border-line bg-surface text-fg [&_svg]:size-5">
          <span aria-hidden className="absolute -right-1.5 -top-1.5 size-4 rounded-[4px] bg-tint-yellow" />
          <span className="relative">{icon}</span>
        </div>
      )}
      <h3 className="max-w-sm font-serif text-[1.75rem] leading-[1.1] tracking-[-0.02em] text-fg">{title}</h3>
      {description && <p className="mt-3 max-w-sm text-sm text-fg-muted">{description}</p>}
      {actions && <div className="mt-6 flex flex-wrap items-center justify-center gap-2">{actions}</div>}
    </div>
  ),
);
EmptyState.displayName = "EmptyState";
