// Ported from MyUILibrary (MinimalCalloutAlert) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { AlertCircle, CheckCircle2, AlertTriangle, Info, X } from "@/lib/icons";

export type AlertVariant = 'error' | 'warning' | 'success' | 'info';

export interface MinimalCalloutAlertProps {
  variant?: AlertVariant;
  title?: string;
  message?: string;
  dismissible?: boolean;
  onClose?: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export const MinimalCalloutAlert: React.FC<MinimalCalloutAlertProps> = ({
  variant = 'error',
  title = 'Error!',
  message = 'Please try again. If the problem persists, contact support.',
  dismissible = false,
  onClose,
  action,
  className = '',
}) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'error':
        return {
          container:
            'bg-rose-50/70 dark:bg-rose-950/20 border-rose-200/90 dark:border-rose-900/40 text-rose-950 dark:text-rose-200',
          icon: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />,
          title: 'text-fg ',
          message: 'text-fg-body ',
          actionBtn: 'text-rose-600 hover:text-rose-700 dark:text-rose-400',
        };
      case 'warning':
        return {
          container:
            'bg-amber-50/70 dark:bg-amber-950/20 border-amber-200/90 dark:border-amber-900/40 text-amber-950 dark:text-amber-200',
          icon: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
          title: 'text-fg ',
          message: 'text-fg-body ',
          actionBtn: 'text-amber-600 hover:text-amber-700 dark:text-amber-400',
        };
      case 'success':
        return {
          container:
            'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200/90 dark:border-emerald-900/40 text-emerald-950 dark:text-emerald-200',
          icon: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
          title: 'text-fg ',
          message: 'text-fg-body ',
          actionBtn: 'text-emerald-600 hover:text-emerald-700 dark:text-emerald-400',
        };
      case 'info':
        return {
          container:
            'bg-sky-50/70 dark:bg-sky-950/20 border-sky-200/90 dark:border-sky-900/40 text-sky-950 dark:text-sky-200',
          icon: <Info className="w-5 h-5 text-sky-500 shrink-0" />,
          title: 'text-fg ',
          message: 'text-fg-body ',
          actionBtn: 'text-sky-600 hover:text-sky-700 dark:text-sky-400',
        };
    }
  };

  const styles = getVariantStyles();

  return (
    <div
      role="alert"
      className={`w-full max-w-lg mx-auto p-4 sm:p-5 rounded-2xl border transition-all duration-200 shadow-2xs select-none ${styles.container} ${className}`}
    >
      <div className="flex items-start gap-3.5">
        {/* Left Circular Status Icon */}
        <div className="mt-0.5">{styles.icon}</div>

        {/* Content */}
        <div className="flex-1 min-w-0 pr-1">
          {title && (
            <h4 className={`text-xs sm:text-sm font-bold tracking-tight ${styles.title}`}>
              {title}
            </h4>
          )}
          {message && (
            <p className={`text-xs leading-relaxed mt-1 font-sans ${styles.message}`}>
              {message}
            </p>
          )}

          {action && (
            <div className="mt-2.5">
              <button
                type="button"
                onClick={action.onClick}
                className={`text-xs font-semibold underline underline-offset-2 cursor-pointer transition-colors ${styles.actionBtn}`}
              >
                {action.label}
              </button>
            </div>
          )}
        </div>

        {/* Dismiss Button */}
        {dismissible && (
          <button
            type="button"
            onClick={handleClose}
            aria-label="Kapat"
            className="p-1 -mr-1 -mt-1 rounded-lg text-fg-subtle hover:text-fg-body hover:bg-fg/85 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

