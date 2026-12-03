// Ported from MyUILibrary (InteractiveToastNotification) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "@/lib/icons";

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastConfig {
  type: ToastType;
  title: string;
  message: string;
  icon: React.ElementType;
  accentBorder: string;
  bg: string;
  titleColor: string;
  iconColor: string;
}

export const TOAST_CONFIGS: Record<ToastType, ToastConfig> = {
  success: {
    type: 'success',
    title: 'Success!',
    message: 'Your changes have been saved.',
    icon: CheckCircle2,
    accentBorder: 'border-l-emerald-500 dark:border-l-emerald-400',
    bg: 'bg-[#EDFDF3] dark:bg-[#062418] border-emerald-200/90 dark:border-emerald-900',
    titleColor: 'text-emerald-800 dark:text-emerald-300',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
  },
  error: {
    type: 'error',
    title: 'Error!',
    message: 'Something went wrong.',
    icon: XCircle,
    accentBorder: 'border-l-red-500 dark:border-l-red-400',
    bg: 'bg-[#FEF2F2] dark:bg-[#2A0B0B] border-red-200/90 dark:border-red-900',
    titleColor: 'text-red-800 dark:text-red-300',
    iconColor: 'text-red-600 dark:text-red-400',
  },
  warning: {
    type: 'warning',
    title: 'Warning!',
    message: 'Please review your input.',
    icon: AlertTriangle,
    accentBorder: 'border-l-amber-500 dark:border-l-amber-400',
    bg: 'bg-[#FFFBEB] dark:bg-[#2C1C04] border-amber-200/90 dark:border-amber-900',
    titleColor: 'text-amber-800 dark:text-amber-300',
    iconColor: 'text-amber-600 dark:text-amber-400',
  },
  info: {
    type: 'info',
    title: 'Info!',
    message: 'New updates are available.',
    icon: Info,
    accentBorder: 'border-l-blue-500 dark:border-l-blue-400',
    bg: 'bg-[#EFF6FF] dark:bg-[#0B1A30] border-blue-200/90 dark:border-blue-900',
    titleColor: 'text-blue-800 dark:text-blue-300',
    iconColor: 'text-blue-600 dark:text-blue-400',
  },
};

export interface InteractiveToastNotificationProps {
  initialType?: ToastType;
  showTriggerButtons?: boolean;
  className?: string;
  onClose?: () => void;
}

export const InteractiveToastNotification: React.FC<InteractiveToastNotificationProps> = ({
  initialType = 'success',
  showTriggerButtons = true,
  className = '',
  onClose,
}) => {
  const [activeType, setActiveType] = useState<ToastType>(initialType);
  const [isVisible, setIsVisible] = useState(true);

  const config = TOAST_CONFIGS[activeType];
  const IconComponent = config.icon;

  const handleSelectType = (type: ToastType) => {
    setActiveType(type);
    setIsVisible(true);
  };

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  return (
    <div
      className={`relative w-full max-w-xl mx-auto min-h-[300px] p-8 bg-surface rounded-3xl border border-line/90 shadow-xs flex flex-col justify-between select-none font-sans overflow-hidden ${className}`}
    >
      {/* 1. Top Trigger Buttons matching user screenshot */}
      {showTriggerButtons && (
        <div className="flex flex-wrap items-center gap-2">
          {(['success', 'error', 'warning', 'info'] as ToastType[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => handleSelectType(t)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium capitalize transition-all cursor-pointer ${
                activeType === t && isVisible
                  ? 'bg-line/90 text-fg font-semibold shadow-xs ring-1 ring-line-strong '
                  : 'bg-canvas-subtle text-fg-body hover:bg-line/60 '
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      {/* 2. Floating Toast Card positioned at Bottom-Right matching user screenshot */}
      <div className="w-full flex justify-end items-end pt-12">
        {isVisible ? (
          <div
            className={`flex items-center gap-3.5 pl-3.5 pr-4 py-3 rounded-xl border border-l-[5px] ${config.accentBorder} ${config.bg} shadow-lg shadow-black/5 dark:shadow-black/20 max-w-sm transition-all duration-200`}
          >
            {/* Status Icon */}
            <IconComponent className={`w-5 h-5 shrink-0 ${config.iconColor}`} />

            {/* Content */}
            <div className="flex-1 min-w-0 pr-2">
              <h4 className={`text-xs font-bold leading-tight ${config.titleColor}`}>
                {config.title}
              </h4>
              <p className="text-[11px] text-fg-body mt-0.5 leading-snug">
                {config.message}
              </p>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              className="p-1 rounded-md text-fg-subtle hover:text-fg-body hover:bg-fg/85 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsVisible(true)}
            className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
          >
            + Bildirimi Yeniden Göster ({config.title})
          </button>
        )}
      </div>
    </div>
  );
};

