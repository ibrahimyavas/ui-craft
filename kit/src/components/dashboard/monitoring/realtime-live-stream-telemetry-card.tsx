// Ported from MyUILibrary (RealtimeLiveStreamTelemetryCard) onto kit tokens.
import * as React from "react";
import { useState, useEffect } from "react";
import { Pause, Play } from "@/lib/icons";

export interface RealtimeLiveStreamTelemetryCardProps {
  streamTitle?: string;
  sourceInfo?: string;
  currentRate?: string;
  autoscaleThreshold?: string;
  averageRate?: string;
  peakRate?: string;
  floorRate?: string;
  className?: string;
}

export const RealtimeLiveStreamTelemetryCard: React.FC<RealtimeLiveStreamTelemetryCardProps> = ({
  streamTitle = 'Live stream',
  sourceInfo = 'api-gateway · eu-west-1 · 1s resolution',
  currentRate: _currentRate = '4,456',
  autoscaleThreshold = '5,200/s',
  averageRate = '4,187 /s',
  peakRate = '4,638 /s',
  floorRate = '3,721 /s',
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState<'Requests' | 'p99 latency' | 'Errors'>('Requests');
  const [isPaused, setIsPaused] = useState(false);
  const [liveValue, setLiveValue] = useState(4456);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      // Subtle realistic jitter
      setLiveValue((prev) => {
        const delta = Math.floor(Math.random() * 60) - 28;
        const next = Math.max(3800, Math.min(4800, prev + delta));
        return next;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left pb-4 border-b border-surface/5">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {streamTitle}
            </h3>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Streaming
            </span>
          </div>
          <p className="text-xs text-fg-subtle font-mono">
            {sourceInfo}
          </p>
        </div>

        {/* View Tabs & Pause */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-[#12141C] p-1 rounded-xl border border-surface/5">
            {(['Requests', 'p99 latency', 'Errors'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#1C1F2B] text-white font-bold shadow-xs'
                    : 'text-fg-subtle hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface/10 hover:border-surface/20 bg-[#12141C] text-xs font-semibold text-white transition-all cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5 text-emerald-400" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 text-fg-subtle" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* ================= PRIMARY STAT WITH AUTOSCALE TARGET ================= */}
      <div className="flex items-baseline justify-between text-left">
        <div className="space-y-0.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
              {liveValue.toLocaleString()}
            </span>
            <span className="text-sm font-mono text-fg-subtle">/s</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-fg-subtle">
          <span className="w-2 h-2 rounded-full bg-red-500/80" />
          <span>Autoscale at {autoscaleThreshold}</span>
        </div>
      </div>

      {/* ================= WAVEFORM GRAPH CANVAS ================= */}
      <div className="relative w-full h-48 bg-[#0D0F15] rounded-2xl border border-surface/5 overflow-hidden p-4 flex flex-col justify-between">
        {/* Autoscale Threshold Dashed Line */}
        <div className="absolute top-8 left-0 right-0 border-b border-dashed border-red-500/40 z-10" />

        {/* SVG Waveform Curve */}
        <div className="absolute inset-0 pt-4 pb-8 px-2 flex items-center justify-center">
          <svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 800 200"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="waveFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Gradient Fill under wave */}
            <path
              d="M 0 110 Q 120 170 240 120 T 480 125 T 720 70 L 800 85 L 800 200 L 0 200 Z"
              fill="url(#waveFill)"
            />

            {/* Main Spline Wave Line */}
            <path
              d="M 0 110 Q 120 170 240 120 T 480 125 T 720 70 L 800 85"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Current Value Pulsing Dot */}
            <circle cx="800" cy="85" r="4" fill="#FFFFFF" />
            <circle cx="800" cy="85" r="7" fill="#FFFFFF" opacity="0.4" className="animate-ping" />
          </svg>
        </div>

        {/* X-axis Timestamps */}
        <div className="absolute bottom-2 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-fg-muted z-10">
          <span>-60s</span>
          <span>-45s</span>
          <span>-30s</span>
          <span>-15s</span>
          <span className="text-white">now</span>
        </div>
      </div>

      {/* ================= 4 LOWER KPI CARDS ================= */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
        <div className="p-3.5 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-1">
          <div className="text-[11px] text-fg-subtle font-mono">Now</div>
          <div className="text-sm sm:text-base font-bold text-white font-mono">
            {liveValue.toLocaleString()} <span className="text-xs text-fg-muted">/s</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-1">
          <div className="text-[11px] text-fg-subtle font-mono">Average</div>
          <div className="text-sm sm:text-base font-bold text-white font-mono">
            {averageRate}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-1">
          <div className="text-[11px] text-fg-subtle font-mono">Peak</div>
          <div className="text-sm sm:text-base font-bold text-white font-mono">
            {peakRate}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-1">
          <div className="text-[11px] text-fg-subtle font-mono">Floor</div>
          <div className="text-sm sm:text-base font-bold text-white font-mono">
            {floorRate}
          </div>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const ApiGatewayLiveTelemetryStream = RealtimeLiveStreamTelemetryCard;
export const LiveRequestWaveformCard = RealtimeLiveStreamTelemetryCard;
export const OpsLiveStreamRateMonitor = RealtimeLiveStreamTelemetryCard;

