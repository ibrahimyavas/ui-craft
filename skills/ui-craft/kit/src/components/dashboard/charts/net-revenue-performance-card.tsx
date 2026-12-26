// Ported from MyUILibrary (NetRevenuePerformanceCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface RevenueMetricSummary {
  peak: string;
  dailyAverage: string;
  lowest: string;
}

export interface NetRevenuePerformanceCardProps {
  cardTitle?: string;
  revenueAmount?: string;
  growthText?: string;
  summaryMetrics?: RevenueMetricSummary;
  className?: string;
}

export const DEFAULT_SUMMARY_METRICS: RevenueMetricSummary = {
  peak: '$47,896',
  dailyAverage: '$42,402',
  lowest: '$35,512',
};

export const NetRevenuePerformanceCard: React.FC<NetRevenuePerformanceCardProps> = ({
  cardTitle = 'Net revenue',
  revenueAmount = '$45,817',
  growthText = '+23.1% over 30D period',
  summaryMetrics = DEFAULT_SUMMARY_METRICS,
  className = '',
}) => {
  const [period, setPeriod] = useState<'7D' | '30D' | '12M'>('30D');

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#0B0C10] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER & TIME PERIOD SELECTOR ================= */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 text-left">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-fg-subtle block">
            {cardTitle}
          </span>
          <div className="flex items-baseline gap-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight">
              {revenueAmount}
            </h2>
            <span className="text-xs font-mono font-medium text-emerald-400">
              {growthText}
            </span>
          </div>
        </div>

        {/* 7D | 30D | 12M Period Selector */}
        <div className="flex items-center bg-[#12141C] p-1 rounded-xl border border-surface/5 self-start sm:self-auto">
          {(['7D', '30D', '12M'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                period === p
                  ? 'bg-surface text-fg font-bold shadow-xs'
                  : 'text-fg-subtle hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* ================= SMOOTH SVG AREA CHART ================= */}
      <div className="pt-2 relative">
        <div className="w-full h-56 sm:h-64">
          <svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 900 220"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="netRevGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Y Axis Grid lines & labels */}
            {/* $60k */}
            <text x="35" y="24" fill="#64748B" fontSize="11" fontFamily="monospace" textAnchor="end">
              $60k
            </text>
            <line x1="45" y1="20" x2="890" y2="20" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

            {/* $40k */}
            <text x="35" y="84" fill="#64748B" fontSize="11" fontFamily="monospace" textAnchor="end">
              $40k
            </text>
            <line x1="45" y1="80" x2="890" y2="80" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

            {/* $20k */}
            <text x="35" y="144" fill="#64748B" fontSize="11" fontFamily="monospace" textAnchor="end">
              $20k
            </text>
            <line x1="45" y1="140" x2="890" y2="140" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

            {/* $0 */}
            <text x="35" y="204" fill="#64748B" fontSize="11" fontFamily="monospace" textAnchor="end">
              $0
            </text>
            <line x1="45" y1="200" x2="890" y2="200" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

            {/* Area Fill */}
            <path
              d="M 45 92 
                 C 100 102, 160 100, 230 84 
                 C 300 78, 380 82, 450 74 
                 C 520 66, 580 72, 650 80 
                 C 720 74, 800 64, 885 68 
                 L 885 200 L 45 200 Z"
              fill="url(#netRevGradient)"
            />

            {/* Smooth Spline Curve Line */}
            <path
              d="M 45 92 
                 C 100 102, 160 100, 230 84 
                 C 300 78, 380 82, 450 74 
                 C 520 66, 580 72, 650 80 
                 C 720 74, 800 64, 885 68"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* X Axis Date Labels */}
        <div className="flex justify-between pl-11 pr-2 pt-2 text-[11px] font-mono text-fg-muted border-t border-surface/5">
          <span>Jun 1</span>
          <span>Jun 6</span>
          <span>Jun 11</span>
          <span>Jun 16</span>
          <span>Jun 21</span>
          <span>Jun 26</span>
        </div>
      </div>

      {/* ================= BOTTOM 3 STAT METRIC CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        {/* Peak */}
        <div className="rounded-2xl bg-[#10121A] border border-surface/5 p-4 text-left space-y-1">
          <span className="text-xs text-fg-subtle font-medium">Peak</span>
          <div className="text-lg font-bold text-white font-mono">
            {summaryMetrics.peak}
          </div>
        </div>

        {/* Daily average */}
        <div className="rounded-2xl bg-[#10121A] border border-surface/5 p-4 text-left space-y-1">
          <span className="text-xs text-fg-subtle font-medium">Daily average</span>
          <div className="text-lg font-bold text-white font-mono">
            {summaryMetrics.dailyAverage}
          </div>
        </div>

        {/* Lowest */}
        <div className="rounded-2xl bg-[#10121A] border border-surface/5 p-4 text-left space-y-1">
          <span className="text-xs text-fg-subtle font-medium">Lowest</span>
          <div className="text-lg font-bold text-white font-mono">
            {summaryMetrics.lowest}
          </div>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const FinancialPerformanceChart = NetRevenuePerformanceCard;
export const NetRevenueAreaCard = NetRevenuePerformanceCard;
export const RevenueTrajectoryCard = NetRevenuePerformanceCard;

