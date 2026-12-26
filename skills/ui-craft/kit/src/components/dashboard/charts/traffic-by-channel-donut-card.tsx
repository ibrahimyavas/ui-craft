// Ported from MyUILibrary (TrafficByChannelDonutCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface TrafficChannelData {
  id: string;
  name: string;
  value: number;
  percentage: number;
  color: string; // HEX color for donut segment and dot
}

export interface TrafficByChannelDonutCardProps {
  cardTitle?: string;
  cardSubtitle?: string;
  initialChannels?: TrafficChannelData[];
  totalSessionsLabel?: string;
  className?: string;
}

export const DEFAULT_TRAFFIC_CHANNELS: TrafficChannelData[] = [
  { id: 'organic', name: 'Organic search', value: 5842, percentage: 45.5, color: '#FFFFFF' },
  { id: 'direct', name: 'Direct', value: 3210, percentage: 25.0, color: '#A1A1AA' },
  { id: 'referral', name: 'Referral', value: 1680, percentage: 13.1, color: '#71717A' },
  { id: 'email', name: 'Email', value: 1145, percentage: 8.9, color: '#3F3F46' },
  { id: 'paid-social', name: 'Paid social', value: 968, percentage: 7.5, color: '#27272A' },
];

export const TrafficByChannelDonutCard: React.FC<TrafficByChannelDonutCardProps> = ({
  cardTitle = 'Traffic by channel',
  cardSubtitle = 'Where visitors came from over the last 30 days.',
  initialChannels = DEFAULT_TRAFFIC_CHANNELS,
  totalSessionsLabel = 'Sessions',
  className = '',
}) => {
  const [metricMode, setMetricMode] = useState<'Sessions' | 'Revenue'>('Sessions');

  const totalSessions = initialChannels.reduce((sum, item) => sum + item.value, 0);

  // Calculate SVG Donut strokeDasharray and strokeDashoffset
  // Circumference = 2 * PI * R. If R = 75, Circumference = 471.24
  const radius = 75;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <div
      className={`w-full max-w-4xl mx-auto rounded-3xl bg-[#0B0C10] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER WITH METRIC MODE TOGGLE ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left pb-4 border-b border-surface/5">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {cardTitle}
          </h3>
          <p className="text-xs text-fg-subtle">
            {cardSubtitle}
          </p>
        </div>

        {/* Sessions / Revenue Toggle */}
        <div className="flex items-center bg-[#12141C] p-1 rounded-xl border border-surface/5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMetricMode('Sessions')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              metricMode === 'Sessions'
                ? 'bg-[#1C1F2B] text-white font-bold shadow-xs'
                : 'text-fg-subtle hover:text-white'
            }`}
          >
            Sessions
          </button>
          <button
            type="button"
            onClick={() => setMetricMode('Revenue')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              metricMode === 'Revenue'
                ? 'bg-[#1C1F2B] text-white font-bold shadow-xs'
                : 'text-fg-subtle hover:text-white'
            }`}
          >
            Revenue
          </button>
        </div>
      </div>

      {/* ================= DONUT CHART & LEGEND SPLIT ================= */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-2">
        {/* Left: Donut SVG with Center Callout (md:col-span-5) */}
        <div className="md:col-span-5 flex justify-center items-center relative">
          <div className="w-52 h-52 relative flex items-center justify-center">
            <svg
              className="w-full h-full transform -rotate-90"
              viewBox="0 0 200 200"
            >
              {/* Background ring track */}
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="rgba(255, 255, 255, 0.04)"
                strokeWidth="24"
              />

              {/* Segments */}
              {initialChannels.map((item) => {
                const strokeDasharray = `${(item.percentage / 100) * circumference} ${circumference}`;
                const strokeDashoffset = -((cumulativePercent / 100) * circumference);
                cumulativePercent += item.percentage;

                return (
                  <circle
                    key={item.id}
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    stroke={item.color}
                    strokeWidth="24"
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-500 hover:opacity-80 cursor-pointer"
                  />
                );
              })}
            </svg>

            {/* Donut Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-2xl font-extrabold text-white font-mono tracking-tight">
                {metricMode === 'Sessions'
                  ? totalSessions.toLocaleString()
                  : `$${(totalSessions * 1.85).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`}
              </span>
              <span className="text-[11px] text-fg-subtle font-medium">
                {metricMode === 'Sessions' ? totalSessionsLabel : 'Revenue'}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Channel Breakdown List (md:col-span-7) */}
        <div className="md:col-span-7 space-y-3 text-left">
          {initialChannels.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between py-1.5 px-3 rounded-xl hover:bg-surface/[0.02] transition-colors"
            >
              {/* Channel Indicator & Name */}
              <div className="flex items-center gap-2.5">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs font-semibold text-white tracking-tight">
                  {item.name}
                </span>
              </div>

              {/* Channel Stats (Value & Percentage) */}
              <div className="flex items-center gap-6 font-mono text-xs">
                <span className="text-fg-subtle font-medium">
                  {metricMode === 'Sessions'
                    ? item.value.toLocaleString()
                    : `$${(item.value * 1.85).toFixed(0)}`}
                </span>
                <span className="text-fg-muted w-12 text-right">
                  {item.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const TrafficSourcesDonutChart = TrafficByChannelDonutCard;
export const AcquisitionChannelBreakdownCard = TrafficByChannelDonutCard;
export const MonochromeDonutAnalyticsCard = TrafficByChannelDonutCard;

