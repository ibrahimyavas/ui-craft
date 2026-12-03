import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { CheckCircle, Info, Warning, WarningCircle, X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export const alertVariants = cva(
  "relative flex gap-3 rounded-lg border p-4 text-sm [&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      tone: {
        neutral: "border-line bg-surface text-fg-body [&>svg]:text-fg-muted",
        info: "border-transparent bg-tint-blue text-ink-blue",
        success: "border-transparent bg-tint-green text-ink-green",
        warning: "border-transparent bg-tint-yellow text-ink-yellow",
        error: "border-transparent bg-tint-red text-ink-red",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

const icons = {
  neutral: <Info weight="bold" />,
  info: <Info weight="fill" />,
  success: <CheckCircle weight="fill" />,
  warning: <Warning weight="fill" />,
  error: <WarningCircle weight="fill" />,
};

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof alertVariants> {
  title?: React.ReactNode;
  /** Replace the default icon, or pass null to hide it. */
  icon?: React.ReactNode | null;
  /** Buttons or links shown under the message. */
  actions?: React.ReactNode;
  /** Shows a close button that calls this. */
  onDismiss?: () => void;
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, tone, title, icon, actions, onDismiss, children, ...props }, ref) => (
    <div
      ref={ref}
      role={tone === "error" || tone === "warning" ? "alert" : "status"}
      className={cn(alertVariants({ tone }), onDismiss && "pr-10", className)}
      {...props}
    >
      {icon === undefined ? icons[tone ?? "neutral"] : icon}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title && <p className="font-medium leading-5 text-fg">{title}</p>}
        {children && <div className={cn("leading-relaxed", title && "opacity-90")}>{children}</div>}
        {actions && <div className="mt-2 flex flex-wrap items-center gap-3">{actions}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss"
          className="absolute right-3 top-3 grid size-6 place-items-center rounded-md opacity-60 transition-opacity hover:opacity-100"
        >
          <X weight="bold" className="size-3" />
        </button>
      )}
    </div>
  ),
);
Alert.displayName = "Alert";
