// Ported from MyUILibrary (ServiceHealthTelemetryGrid) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface TelemetryKpiCard {
  id: string;
  name: string;
  value: string;
  badge: string;
  badgeType: 'positive' | 'negative' | 'neutral';
  peak: string;
  average: string;
  low: string;
  sparklinePath: string;
  chartPath: string;
}

export interface ServiceHealthTelemetryGridProps {
  cardTitle?: string;
  cardSubtitle?: string;
  initialCards?: TelemetryKpiCard[];
  className?: string;
}

export const DEFAULT_TELEMETRY_CARDS: TelemetryKpiCard[] = [
  {
    id: 'req-rate',
    name: 'Request rate',
    value: '4.8k req/s',
    badge: '+6.4%',
    badgeType: 'positive',
    peak: '5.1k req/s',
    average: '4.8k req/s',
    low: '4.4k req/s',
    sparklinePath: 'M 0 35 C 25 32, 50 38, 75 42 C 100 45, 125 36, 150 34 C 175 32, 200 24, 225 25 C 250 26, 275 35, 300 32',
    chartPath: 'M 0 45 C 50 55, 120 70, 180 82 C 240 92, 300 78, 360 74 C 420 70, 480 85, 540 82 C 600 79, 660 55, 720 52 C 780 49, 840 70, 900 64',
  },
  {
    id: 'p95-latency',
    name: 'p95 latency',
    value: '184 ms',
    badge: '+8.1%',
    badgeType: 'negative',
    peak: '210 ms',
    average: '184 ms',
    low: '162 ms',
    sparklinePath: 'M 0 38 C 30 38, 60 30, 90 28 C 120 26, 150 36, 180 34 C 210 32, 240 24, 270 26 C 285 28, 295 32, 300 34',
    chartPath: 'M 0 55 C 60 52, 120 40, 180 38 C 240 36, 300 52, 360 50 C 420 48, 480 34, 540 36 C 600 38, 660 44, 720 48 C 780 50, 840 60, 900 58',
  },
  {
    id: 'error-rate',
    name: 'Error rate',
    value: '0.45 %',
    badge: '+14.3%',
    badgeType: 'negative',
    peak: '0.62 %',
    average: '0.45 %',
    low: '0.28 %',
    sparklinePath: 'M 0 42 C 35 40, 70 42, 105 38 C 140 34, 175 32, 210 38 C 245 42, 275 38, 300 36',
    chartPath: 'M 0 68 C 60 66, 120 68, 180 62 C 240 56, 300 52, 360 62 C 420 70, 480 66, 540 64 C 600 62, 660 50, 720 48 C 780 46, 840 62, 900 60',
  },
  {
    id: 'cpu-saturation',
    name: 'CPU saturation',
    value: '60 %',
    badge: '-4.2%',
    badgeType: 'positive',
    peak: '68 %',
    average: '60 %',
    low: '52 %',
    sparklinePath: 'M 0 32 C 30 35, 60 40, 90 42 C 120 44, 150 36, 180 32 C 210 28, 240 30, 270 34 C 285 36, 295 38, 300 38',
    chartPath: 'M 0 48 C 60 52, 120 60, 180 64 C 240 66, 300 54, 360 48 C 420 42, 480 46, 540 52 C 600 56, 660 62, 720 66 C 780 68, 840 74, 900 72',
  },
];

export const ServiceHealthTelemetryGrid: React.FC<ServiceHealthTelemetryGridProps> = ({
  cardTitle = 'Service health',
  cardSubtitle = 'Live signals from the ingest tier. Select a card for detail.',
  initialCards = DEFAULT_TELEMETRY_CARDS,
  className = '',
}) => {
  const [activeWindow, setActiveWindow] = useState<'1h' | '24h' | '7d'>('24h');
  const [selectedCardId, setSelectedCardId] = useState<string>(initialCards[0]?.id || 'req-rate');

  const selectedCard = initialCards.find((c) => c.id === selectedCardId) || initialCards[0];

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER & TIME WINDOW TOGGLE ================= */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 text-left pb-4 border-b border-surface/5">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {cardTitle}
          </h3>
          <p className="text-xs text-fg-subtle">
            {cardSubtitle}
          </p>
        </div>

        {/* 1h | 24h | 7d Pill Selector */}
        <div className="flex items-center bg-[#12141C] p-1 rounded-xl border border-surface/5 self-start sm:self-auto">
          {(['1h', '24h', '7d'] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setActiveWindow(w)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                activeWindow === w
                  ? 'bg-surface text-fg font-bold shadow-xs'
                  : 'text-fg-subtle hover:text-white'
              }`}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      {/* ================= 2x2 METRIC CARDS WITH SPARKLINE WAVEFORMS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {initialCards.map((card) => {
          const isSelected = card.id === selectedCardId;
          const isPositive = card.badgeType === 'positive';

          return (
            <div
              key={card.id}
              onClick={() => setSelectedCardId(card.id)}
              className={`rounded-2xl p-4 sm:p-5 text-left transition-all cursor-pointer space-y-3 relative overflow-hidden ${
                isSelected
                  ? 'bg-[#12141C] border border-surface/30 shadow-lg'
                  : 'bg-[#0E1016] border border-surface/5 hover:border-surface/15'
              }`}
            >
              {/* Card Title & Delta Badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-fg-subtle">
                  {card.name}
                </span>
                <span
                  className={`text-[11px] font-mono font-bold ${
                    isPositive ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {card.badge}
                </span>
              </div>

              {/* Big Metric Value */}
              <div className="text-xl sm:text-2xl font-extrabold text-white font-mono tracking-tight">
                {card.value}
              </div>

              {/* Sparkline Waveform */}
              <div className="h-10 w-full pt-1">
                <svg
                  className="w-full h-full overflow-visible"
                  viewBox="0 0 300 50"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id={`grad-${card.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path
                    d={`${card.sparklinePath} L 300 50 L 0 50 Z`}
                    fill={`url(#grad-${card.id})`}
                  />
                  <path
                    d={card.sparklinePath}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= BOTTOM EXPANDED CHART PANEL ================= */}
      {selectedCard && (
        <div className="rounded-2xl bg-[#0E1016] border border-surface/5 p-5 sm:p-6 space-y-4 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <h4 className="text-sm font-bold text-white tracking-tight">
                {selectedCard.name}
              </h4>
              <span className="text-xs text-fg-muted font-mono">
                last {activeWindow}
              </span>
            </div>
            <div className="text-base sm:text-lg font-bold text-white font-mono">
              {selectedCard.value}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-2">
            {/* Wide Area Waveform (md:col-span-9) */}
            <div className="md:col-span-9 h-36 sm:h-44 w-full">
              <svg
                className="w-full h-full overflow-visible"
                viewBox="0 0 900 120"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="detailWaveGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path
                  d={`${selectedCard.chartPath} L 900 120 L 0 120 Z`}
                  fill="url(#detailWaveGradient)"
                />
                <path
                  d={selectedCard.chartPath}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Stats Column (md:col-span-3) */}
            <div className="md:col-span-3 space-y-2">
              <div className="rounded-xl bg-[#141620] border border-surface/5 p-2.5">
                <span className="text-[11px] text-fg-subtle font-medium block">Peak</span>
                <span className="text-xs font-bold text-white font-mono">
                  {selectedCard.peak}
                </span>
              </div>
              <div className="rounded-xl bg-[#141620] border border-surface/5 p-2.5">
                <span className="text-[11px] text-fg-subtle font-medium block">Average</span>
                <span className="text-xs font-bold text-white font-mono">
                  {selectedCard.average}
                </span>
              </div>
              <div className="rounded-xl bg-[#141620] border border-surface/5 p-2.5">
                <span className="text-[11px] text-fg-subtle font-medium block">Low</span>
                <span className="text-xs font-bold text-white font-mono">
                  {selectedCard.low}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Convenient Export Aliases
export const IngestTierTelemetryCard = ServiceHealthTelemetryGrid;
export const LiveServiceTelemetryDashboard = ServiceHealthTelemetryGrid;
export const OpsTelemetryWaveformGrid = ServiceHealthTelemetryGrid;

