// Ported from MyUILibrary (ToastNotificationTriggerHub) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Check, AlertCircle, Info, Loader2, X } from "@/lib/icons";

export type ToastKind = 'success' | 'error' | 'info' | 'progress';

export interface ToastItem {
  id: string;
  kind: ToastKind;
  title: string;
  message: string;
}

export interface ToastNotificationTriggerHubProps {
  cardTitle?: string;
  cardDescription?: string;
  onTriggerToast?: (kind: ToastKind) => void;
  className?: string;
}

export const ToastNotificationTriggerHub: React.FC<ToastNotificationTriggerHubProps> = ({
  cardTitle = 'Toast notifications',
  cardDescription = 'Transient messages stack in the corner, collapse when idle and expand on hover.',
  onTriggerToast,
  className = '',
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [isHovered, setIsHovered] = useState(false);

  const addToast = (kind: ToastKind) => {
    onTriggerToast?.(kind);

    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
    let title = '';
    let message = '';

    switch (kind) {
      case 'success':
        title = 'Deployment completed';
        message = 'Production cluster updated to v2.14.0';
        break;
      case 'error':
        title = 'Gateway timeout (504)';
        message = 'Unable to reach backend auth upstream.';
        break;
      case 'info':
        title = 'Scheduled maintenance';
        message = 'Read replica failover starts in 30 mins.';
        break;
      case 'progress':
        title = 'Building Docker image...';
        message = 'Step 4/7: Compiling frontend assets.';
        break;
    }

    setToasts((prev) => [ { id, kind, title, message }, ...prev.slice(0, 5) ]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const clearAllToasts = () => {
    setToasts([]);
  };

  return (
    <div
      className={`relative w-full max-w-lg mx-auto rounded-3xl bg-[#0C0E14] text-slate-200 border border-surface/5 p-6 sm:p-7 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* Card Header */}
      <div className="text-left space-y-1.5">
        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
          {cardTitle}
        </h3>
        <p className="text-xs text-fg-subtle leading-relaxed">
          {cardDescription}
        </p>
      </div>

      {/* 2x2 Grid of Notification Trigger Buttons */}
      <div className="grid grid-cols-2 gap-3">
        {/* Success Button */}
        <button
          type="button"
          onClick={() => addToast('success')}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#131620] hover:bg-[#1A1E2B] border border-surface/5 text-xs font-semibold text-white transition-all cursor-pointer shadow-xs active:scale-95 group"
        >
          <span className="w-4 h-4 rounded-full border border-emerald-400/80 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
            <Check className="w-2.5 h-2.5 stroke-[3]" />
          </span>
          <span>Success</span>
        </button>

        {/* Error Button */}
        <button
          type="button"
          onClick={() => addToast('error')}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#131620] hover:bg-[#1A1E2B] border border-surface/5 text-xs font-semibold text-white transition-all cursor-pointer shadow-xs active:scale-95 group"
        >
          <span className="w-4 h-4 rounded-full border border-rose-400/80 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform">
            <AlertCircle className="w-2.5 h-2.5 stroke-[3]" />
          </span>
          <span>Error</span>
        </button>

        {/* Info Button */}
        <button
          type="button"
          onClick={() => addToast('info')}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#131620] hover:bg-[#1A1E2B] border border-surface/5 text-xs font-semibold text-white transition-all cursor-pointer shadow-xs active:scale-95 group"
        >
          <span className="w-4 h-4 rounded-full border border-line-strong flex items-center justify-center text-fg-subtle group-hover:scale-110 transition-transform">
            <Info className="w-2.5 h-2.5 stroke-[2.5]" />
          </span>
          <span>Info</span>
        </button>

        {/* Progress Button */}
        <button
          type="button"
          onClick={() => addToast('progress')}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#131620] hover:bg-[#1A1E2B] border border-surface/5 text-xs font-semibold text-white transition-all cursor-pointer shadow-xs active:scale-95 group"
        >
          <Loader2 className="w-3.5 h-3.5 text-fg-subtle animate-spin" />
          <span>Progress</span>
        </button>
      </div>

      {/* Bottom Status / Active Toasts Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#131620] border border-surface/5 text-xs">
        <span className="font-mono text-fg-subtle text-[11px]">
          {toasts.length === 0 ? 'No active toasts' : `${toasts.length} active toast${toasts.length > 1 ? 's' : ''}`}
        </span>
        <button
          type="button"
          onClick={clearAllToasts}
          disabled={toasts.length === 0}
          className={`text-[11px] font-medium transition-colors cursor-pointer ${
            toasts.length === 0
              ? 'text-fg-body cursor-not-allowed'
              : 'text-fg-subtle hover:text-white'
          }`}
        >
          Clear all
        </button>
      </div>

      {/* Interactive Floating Stacked Toasts Container */}
      {toasts.length > 0 && (
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="pt-2 space-y-2 text-left"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-fg-muted pb-1">
            <span>Stack preview ({isHovered ? 'Expanded on hover' : 'Collapsed'})</span>
            <span>Hover to expand</span>
          </div>

          <div className="relative">
            {toasts.map((toast, index) => {
              // When collapsed (not hovered), stack them with slight offsets
              const isTop = index === 0;
              const offsetY = isHovered ? index * 60 : index * 8;
              const scale = isHovered ? 1 : 1 - index * 0.04;
              const zIndex = 30 - index;
              const opacity = isHovered ? 1 : 1 - index * 0.15;

              return (
                <div
                  key={toast.id}
                  style={{
                    transform: isHovered
                      ? `translateY(${offsetY}px)`
                      : `translateY(${offsetY}px) scale(${scale})`,
                    zIndex,
                    opacity,
                  }}
                  className={`rounded-2xl p-3.5 border transition-all duration-300 flex items-start justify-between gap-3 shadow-xl backdrop-blur-md ${
                    isHovered ? 'relative' : isTop ? 'relative' : 'absolute top-0 left-0 right-0'
                  } ${
                    toast.kind === 'success'
                      ? 'bg-[#0B1A12] border-emerald-500/20 text-emerald-300'
                      : toast.kind === 'error'
                      ? 'bg-[#1C0D0F] border-rose-500/20 text-rose-300'
                      : toast.kind === 'progress'
                      ? 'bg-[#121622] border-sky-500/20 text-sky-300'
                      : 'bg-[#14161F] border-surface/10 text-fg-subtle'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {toast.kind === 'success' && (
                      <span className="w-4 h-4 mt-0.5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                    {toast.kind === 'error' && (
                      <span className="w-4 h-4 mt-0.5 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
                        <AlertCircle className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                    {toast.kind === 'progress' && (
                      <Loader2 className="w-4 h-4 mt-0.5 text-sky-400 animate-spin shrink-0" />
                    )}
                    {toast.kind === 'info' && (
                      <span className="w-4 h-4 mt-0.5 rounded-full bg-fg-muted/20 text-fg-subtle flex items-center justify-center shrink-0">
                        <Info className="w-2.5 h-2.5 stroke-[2.5]" />
                      </span>
                    )}

                    <div className="space-y-0.5">
                      <h4 className="text-xs font-bold text-white tracking-tight leading-tight">
                        {toast.title}
                      </h4>
                      <p className="text-[11px] text-fg-subtle leading-snug">
                        {toast.message}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeToast(toast.id)}
                    className="text-fg-muted hover:text-white p-1 rounded-md transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// Convenient Export Aliases
export const ToastNotificationsHub = ToastNotificationTriggerHub;
export const InteractiveToastStackCard = ToastNotificationTriggerHub;
export const CollapsibleToastManager = ToastNotificationTriggerHub;

