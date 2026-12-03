// Ported from MyUILibrary (ServiceTimeoutDiagnosticsCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  AlertTriangle,
  RotateCw,
  ExternalLink,
  Copy,
  Check,
} from "@/lib/icons";

export interface ServiceTimeoutDiagnosticsCardProps {
  title?: string;
  description?: string;
  requestEndpoint?: string;
  traceId?: string;
  lastSuccess?: string;
  footerHelpText?: string;
  statusPageUrl?: string;
  className?: string;
  onRetry?: () => Promise<void> | void;
}

export const ServiceTimeoutDiagnosticsCard: React.FC<ServiceTimeoutDiagnosticsCardProps> = ({
  title = 'We could not load your orders',
  description = 'The request to the orders service timed out after 30 seconds. Your data is safe and nothing was changed.',
  requestEndpoint = 'GET /v2/workspaces/orders',
  traceId = '8f31c0a4e7b2',
  lastSuccess = 'Today, 14:02',
  footerHelpText = 'Still failing after a couple of attempts? Send the trace ID to support and we will pick it up from there.',
  statusPageUrl = 'https://status.example.com',
  className = '',
  onRetry,
}) => {
  const [isRetrying, setIsRetrying] = useState(false);
  const [copiedTrace, setCopiedTrace] = useState(false);

  const handleRetry = async () => {
    setIsRetrying(true);
    try {
      if (onRetry) {
        await onRetry();
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }
    } finally {
      setIsRetrying(false);
    }
  };

  const copyTraceId = () => {
    navigator.clipboard?.writeText(traceId);
    setCopiedTrace(true);
    setTimeout(() => setCopiedTrace(false), 2000);
  };

  return (
    <div className={`w-full max-w-xl mx-auto space-y-3 font-sans text-left ${className}`}>
      {/* ================= DIAGNOSTICS CARD ================= */}
      <div className="w-full rounded-2xl bg-[#0F1015] border border-surface/10 p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Header with Warning Icon & Descriptions */}
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 text-amber-400 shadow-sm">
            <AlertTriangle className="w-5 h-5" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {title}
            </h2>
            <p className="text-xs sm:text-[13px] text-fg-subtle leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {/* Diagnostic Telemetry Rows */}
        <div className="space-y-2">
          {/* Request Endpoint */}
          <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#141620] border border-surface/5 text-xs">
            <span className="text-fg-subtle font-medium">Request</span>
            <span className="font-mono text-slate-200 font-medium">{requestEndpoint}</span>
          </div>

          {/* Trace ID with Copy Action */}
          <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#141620] border border-surface/5 text-xs">
            <span className="text-fg-subtle font-medium">Trace</span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-slate-200 font-medium">{traceId}</span>
              <button
                type="button"
                onClick={copyTraceId}
                className="text-fg-muted hover:text-white transition-colors cursor-pointer p-0.5"
                title="Copy trace ID"
              >
                {copiedTrace ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Last Success */}
          <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#141620] border border-surface/5 text-xs">
            <span className="text-fg-subtle font-medium">Last success</span>
            <span className="text-slate-200 font-medium">{lastSuccess}</span>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={handleRetry}
            disabled={isRetrying}
            className="px-5 py-2.5 rounded-xl bg-surface hover:bg-canvas-subtle disabled:opacity-75 text-fg text-xs font-semibold flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isRetrying ? 'animate-spin' : ''}`} />
            {isRetrying ? 'Retrying...' : 'Try again'}
          </button>

          <a
            href={statusPageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-[#161822] hover:bg-[#1E212E] text-slate-200 hover:text-white border border-surface/10 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            Check service status
            <ExternalLink className="w-3.5 h-3.5 text-fg-subtle" />
          </a>
        </div>
      </div>

      {/* ================= FOOTER SUPPORT CAPTION ================= */}
      <div className="text-[11px] text-fg-muted leading-relaxed px-1">
        {footerHelpText}
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const OrdersTimeoutDiagnosticsCard = ServiceTimeoutDiagnosticsCard;
export const ApiTimeoutErrorCard = ServiceTimeoutDiagnosticsCard;
export const TelemetryErrorInspector = ServiceTimeoutDiagnosticsCard;

