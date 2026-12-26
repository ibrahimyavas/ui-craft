// Ported from MyUILibrary (ServiceUptimeHistoryMatrix) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ChevronRight } from "@/lib/icons";

export type DayStatus = 'operational' | 'degraded' | 'outage';

export interface ServiceUptimeRecord {
  id: string;
  name: string;
  uptimePercentage: string;
  days: DayStatus[]; // 90 items for 90 days
}

export interface ServiceUptimeHistoryMatrixProps {
  overallStatus?: string;
  averageUptime?: string;
  initialServices?: ServiceUptimeRecord[];
  className?: string;
}

// Generate realistic 90 days data
const generateDays = (degradedIndexes: number[], outageIndexes: number[]): DayStatus[] => {
  const list: DayStatus[] = Array(90).fill('operational');
  degradedIndexes.forEach((idx) => {
    if (idx < 90) list[idx] = 'degraded';
  });
  outageIndexes.forEach((idx) => {
    if (idx < 90) list[idx] = 'outage';
  });
  return list;
};

export const DEFAULT_UPTIME_SERVICES: ServiceUptimeRecord[] = [
  {
    id: 'srv-1',
    name: 'API',
    uptimePercentage: '99.94% uptime',
    days: generateDays([4, 32, 62, 73], [22, 35]),
  },
  {
    id: 'srv-2',
    name: 'Dashboard',
    uptimePercentage: '99.94% uptime',
    days: generateDays([26, 56, 67, 85], [16, 29]),
  },
  {
    id: 'srv-3',
    name: 'Payments',
    uptimePercentage: '99.93% uptime',
    days: generateDays([11, 22, 40, 51, 80], [69, 83]),
  },
  {
    id: 'srv-4',
    name: 'Webhooks',
    uptimePercentage: '99.93% uptime',
    days: generateDays([3, 13, 31, 42, 71], [60, 74]),
  },
  {
    id: 'srv-5',
    name: 'Search',
    uptimePercentage: '99.94% uptime',
    days: generateDays([18, 47, 58, 76], [7, 21]),
  },
];

export const ServiceUptimeHistoryMatrix: React.FC<ServiceUptimeHistoryMatrixProps> = ({
  overallStatus = 'All systems operational',
  averageUptime = '99.937% average uptime over 90 days',
  initialServices = DEFAULT_UPTIME_SERVICES,
  className = '',
}) => {
  const [selectedRange, setSelectedRange] = useState<'30d' | '60d' | '90d'>('90d');
  const daysToShow = selectedRange === '30d' ? 30 : selectedRange === '60d' ? 60 : 90;

  const getBarColor = (status: DayStatus) => {
    switch (status) {
      case 'operational':
        return 'bg-[#2A2E3B] hover:bg-fg-subtle';
      case 'degraded':
        return 'bg-amber-400 hover:bg-amber-300';
      case 'outage':
        return 'bg-red-500 hover:bg-red-400';
    }
  };

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left pb-4 border-b border-surface/5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {overallStatus}
            </h3>
          </div>
          <p className="text-xs text-fg-subtle font-mono">
            {averageUptime}
          </p>
        </div>

        {/* Time Period Selector Pills */}
        <div className="flex items-center bg-[#12141C] p-1 rounded-xl border border-surface/5 self-start sm:self-auto">
          {(['30d', '60d', '90d'] as const).map((range) => (
            <button
              key={range}
              type="button"
              onClick={() => setSelectedRange(range)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
                selectedRange === range
                  ? 'bg-[#1C1F2B] text-white font-bold shadow-xs'
                  : 'text-fg-subtle hover:text-white'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* ================= SERVICES UPTIME BARS LIST ================= */}
      <div className="space-y-4 text-left">
        {initialServices.map((service) => {
          const visibleDays = service.days.slice(-daysToShow);
          return (
            <div
              key={service.id}
              className="p-4 rounded-2xl bg-[#0E1016] border border-surface/5 hover:border-surface/10 transition-all space-y-2.5"
            >
              {/* Row Header */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 cursor-pointer group">
                  <ChevronRight className="w-3.5 h-3.5 text-fg-muted group-hover:text-white transition-colors" />
                  <span className="font-bold text-white tracking-tight group-hover:text-slate-200">
                    {service.name}
                  </span>
                </div>
                <span className="font-mono text-fg-subtle text-[11px]">
                  {service.uptimePercentage}
                </span>
              </div>

              {/* 90 / 60 / 30 Segmented Daily Bars */}
              <div className="flex items-center gap-[3px] sm:gap-1 w-full h-8 overflow-hidden py-1">
                {visibleDays.map((day, idx) => (
                  <div
                    key={idx}
                    title={`Day ${idx + 1}: ${day}`}
                    className={`flex-1 h-full rounded-[2px] transition-all cursor-pointer ${getBarColor(
                      day
                    )}`}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= BOTTOM LEGEND & TIME SPAN ================= */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs font-mono text-fg-muted border-t border-surface/5">
        <div>{daysToShow} days ago</div>

        {/* Legend */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#2A2E3B]" />
            <span className="text-fg-subtle text-[11px]">Operational</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-fg-subtle text-[11px]">Degraded</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-fg-subtle text-[11px]">Outage</span>
          </div>
        </div>

        <div>Today</div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const MultiServiceUptimeIncidentMatrix = ServiceUptimeHistoryMatrix;
export const StatuspageHistoryMatrix = ServiceUptimeHistoryMatrix;
export const DevopsUptimeHeatStripes = ServiceUptimeHistoryMatrix;

