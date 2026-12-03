// Ported from MyUILibrary (PlanUsageBurnDownDashboard) onto kit tokens.
import * as React from "react";
import { ArrowUpRight } from "@/lib/icons";

export interface ResourceQuota {
  id: string;
  name: string;
  used: string;
  limit: string;
  percentage: number;
  colorType?: 'default' | 'warning' | 'danger'; // default=white, warning=orange, danger=red
}

export interface PlanUsageBurnDownDashboardProps {
  planName?: string;
  planPrice?: string;
  renewalDate?: string;
  quotas?: ResourceQuota[];
  chartWarningText?: string;
  onUpgradePlan?: () => void;
  className?: string;
}

export const DEFAULT_QUOTAS: ResourceQuota[] = [
  {
    id: 'api-requests',
    name: 'API requests',
    used: '1.24M',
    limit: '2M',
    percentage: 62,
    colorType: 'default',
  },
  {
    id: 'seats',
    name: 'Seats',
    used: '18',
    limit: '20',
    percentage: 90,
    colorType: 'warning',
  },
  {
    id: 'storage',
    name: 'Storage',
    used: '41.2 GB',
    limit: '50 GB',
    percentage: 82.4,
    colorType: 'default',
  },
  {
    id: 'build-minutes',
    name: 'Build minutes',
    used: '4,820',
    limit: '5,000',
    percentage: 96.4,
    colorType: 'danger',
  },
  {
    id: 'bandwidth',
    name: 'Bandwidth',
    used: '320 GB',
    limit: '1 TB',
    percentage: 32,
    colorType: 'default',
  },
];

export const PlanUsageBurnDownDashboard: React.FC<PlanUsageBurnDownDashboardProps> = ({
  planName = 'Team plan',
  planPrice = '$99 / month',
  renewalDate = 'renews Mar 31',
  quotas = DEFAULT_QUOTAS,
  chartWarningText = 'Projected to exceed the 5,000 minute allowance on Mar 19',
  onUpgradePlan,
  className = '',
}) => {
  return (
    <div
      className={`w-full max-w-6xl mx-auto space-y-4 text-white select-none ${className}`}
    >
      {/* ================= CARD 1: PLAN SUMMARY ================= */}
      <div className="rounded-3xl bg-[#0C0D12] border border-surface/5 p-6 sm:p-7 flex items-center justify-between shadow-xl">
        <div className="space-y-1 text-left">
          <h2 className="text-base sm:text-lg font-bold tracking-tight text-white">
            {planName}
          </h2>
          <p className="text-xs text-fg-subtle font-medium">
            {planPrice} · {renewalDate}
          </p>
        </div>

        <button
          type="button"
          onClick={onUpgradePlan}
          className="px-4 py-2 rounded-xl bg-surface text-fg hover:bg-line text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-md shadow-white/5 active:scale-95"
        >
          <span>Upgrade plan</span>
          <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
      </div>

      {/* ================= CARD 2: INCLUDED THIS MONTH (RESOURCE QUOTAS) ================= */}
      <div className="rounded-3xl bg-[#0C0D12] border border-surface/5 p-6 sm:p-7 text-left space-y-6 shadow-xl">
        <h3 className="text-xs sm:text-sm font-bold tracking-tight text-white">
          Included this month
        </h3>

        {/* 3-Column Grid for Quota Progress Bars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">
          {quotas.map((q) => {
            const barColor =
              q.colorType === 'danger'
                ? 'bg-rose-500'
                : q.colorType === 'warning'
                ? 'bg-amber-500'
                : 'bg-surface';

            return (
              <div key={q.id} className="space-y-2">
                {/* Metric Label and Values */}
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white tracking-tight">
                    {q.name}
                  </span>
                  <div className="font-mono text-[11px] text-fg-subtle">
                    <span className="font-bold text-slate-200">{q.used}</span>
                    <span className="text-fg-muted"> / {q.limit}</span>
                  </div>
                </div>

                {/* Progress Track */}
                <div className="w-full h-1.5 rounded-full bg-surface/[0.08] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                    style={{ width: `${Math.min(q.percentage, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= CARD 3: BUILD MINUTES BURN-DOWN CHART ================= */}
      <div className="rounded-3xl bg-[#0C0D12] border border-surface/5 p-6 sm:p-7 text-left space-y-4 shadow-xl">
        {/* Title & Legend Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-xs sm:text-sm font-bold tracking-tight text-white">
              Build minutes burn-down
            </h3>
            <div className="flex items-center gap-2 text-xs">
              <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
              <span className="text-fg-subtle font-medium">{chartWarningText}</span>
            </div>
          </div>

          {/* Legend Items */}
          <div className="flex items-center gap-4 text-[11px] font-mono text-fg-subtle">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-[2px] bg-surface inline-block" />
              <span>Used</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 border-b border-dashed border-line-strong inline-block" />
              <span>Projected</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 border-b border-dotted border-fg-subtle inline-block" />
              <span>Allowance</span>
            </div>
          </div>
        </div>

        {/* SVG Projection Burn-Down Chart */}
        <div className="pt-4 relative">
          <div className="w-full h-64 sm:h-72">
            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 900 240"
              preserveAspectRatio="none"
            >
              {/* Y Axis Grid lines & labels */}
              {/* 9k */}
              <text x="35" y="24" fill="#64748B" fontSize="11" fontFamily="monospace" textAnchor="end">
                9k
              </text>
              <line x1="45" y1="20" x2="890" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

              {/* 6k */}
              <text x="35" y="84" fill="#64748B" fontSize="11" fontFamily="monospace" textAnchor="end">
                6k
              </text>
              <line x1="45" y1="80" x2="890" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

              {/* Allowance Horizontal Dotted Line at 5,000 (~100 y) */}
              <line
                x1="45"
                y1="106"
                x2="890"
                y2="106"
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />

              {/* 3k */}
              <text x="35" y="154" fill="#64748B" fontSize="11" fontFamily="monospace" textAnchor="end">
                3k
              </text>
              <line x1="45" y1="150" x2="890" y2="150" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

              {/* 0 */}
              <text x="35" y="224" fill="#64748B" fontSize="11" fontFamily="monospace" textAnchor="end">
                0
              </text>
              <line x1="45" y1="220" x2="890" y2="220" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

              {/* Solid White Line: Used from Mar 1 (x=45, y=220) to Mar 19 (x=530, y=110) */}
              <line
                x1="45"
                y1="220"
                x2="530"
                y2="108"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Dashed Gray Line: Projected from Mar 19 (x=530, y=108) to Mar 31 (x=885, y=36) */}
              <line
                x1="530"
                y1="108"
                x2="885"
                y2="36"
                stroke="#94A3B8"
                strokeWidth="2"
                strokeDasharray="5 5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* X Axis Date Labels */}
          <div className="flex justify-between pl-11 pr-2 pt-2 text-[11px] font-mono text-fg-muted border-t border-surface/5">
            <span>Mar 1</span>
            <span>Mar 11</span>
            <span>Mar 21</span>
            <span>Mar 31</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const TeamPlanUsageBurnDown = PlanUsageBurnDownDashboard;
export const QuotaUsageProjectionDashboard = PlanUsageBurnDownDashboard;
export const CloudResourceBurnDownCard = PlanUsageBurnDownDashboard;

