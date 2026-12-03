// Ported from MyUILibrary (InfrastructureSpendBreakdownCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Plus } from "@/lib/icons";

export interface ServiceSpendItem {
  id: string;
  badgeCode: string;
  name: string;
  categoryAndUsage: string;
  amount: string;
  delta: string;
  deltaType: 'decrease' | 'increase'; // decrease is good (green), increase is higher spend (red)
}

export interface InfrastructureSpendBreakdownCardProps {
  cardTitle?: string;
  cardSubtitle?: string;
  initialServices?: ServiceSpendItem[];
  onConnectBilling?: () => void;
  className?: string;
}

export const DEFAULT_SPEND_SERVICES: ServiceSpendItem[] = [
  {
    id: 'object-storage',
    badgeCode: 'OS',
    name: 'Object storage',
    categoryAndUsage: 'Data · 312 TB stored',
    amount: '$18.7k',
    delta: '-1.8%',
    deltaType: 'decrease',
  },
  {
    id: 'query-warehouse',
    badgeCode: 'QW',
    name: 'Query warehouse',
    categoryAndUsage: 'Analytics · 9,860 credits',
    amount: '$15.4k',
    delta: '+12.7%',
    deltaType: 'increase',
  },
  {
    id: 'network-egress',
    badgeCode: 'NE',
    name: 'Network egress',
    categoryAndUsage: 'Platform · 74 TB transferred',
    amount: '$9.3k',
    delta: '-6.4%',
    deltaType: 'decrease',
  },
  {
    id: 'search-cluster',
    badgeCode: 'SC',
    name: 'Search cluster',
    categoryAndUsage: 'Product · 6 nodes',
    amount: '$7.4k',
    delta: '+0.9%',
    deltaType: 'increase',
  },
  {
    id: 'observability',
    badgeCode: 'OB',
    name: 'Observability',
    categoryAndUsage: 'Platform · 1.4 TB ingested',
    amount: '$5.1k',
    delta: '+3.6%',
    deltaType: 'increase',
  },
];

export const InfrastructureSpendBreakdownCard: React.FC<InfrastructureSpendBreakdownCardProps> = ({
  cardTitle = 'Infrastructure spend',
  cardSubtitle = '$98.1k across 6 services',
  initialServices = DEFAULT_SPEND_SERVICES,
  onConnectBilling,
  className = '',
}) => {
  const [period, setPeriod] = useState<'Month' | 'Quarter'>('Month');

  return (
    <div
      className={`w-full max-w-3xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER WITH PERIOD TOGGLE ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left pb-4 border-b border-surface/5">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {cardTitle}
          </h3>
          <p className="text-xs text-fg-subtle">
            {cardSubtitle}
          </p>
        </div>

        {/* Month / Quarter Toggle */}
        <div className="flex items-center bg-[#12141C] p-1 rounded-xl border border-surface/5 self-start sm:self-auto">
          {(['Month', 'Quarter'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                period === p
                  ? 'bg-[#1C1F2B] text-white font-bold shadow-xs'
                  : 'text-fg-subtle hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* ================= 5 SERVICE SPEND ROWS ================= */}
      <div className="space-y-2">
        {initialServices.map((service) => (
          <div
            key={service.id}
            className="flex items-center justify-between p-3 sm:px-4 sm:py-3.5 rounded-2xl bg-[#0E1016] border border-surface/5 hover:border-surface/10 hover:bg-[#12141C] transition-all"
          >
            {/* Left: Two-letter Monogram Badge & Service Info */}
            <div className="flex items-center gap-3.5 text-left">
              <div className="w-9 h-9 rounded-xl bg-[#171A24] border border-surface/5 flex items-center justify-center font-mono font-bold text-xs text-fg-subtle shrink-0">
                {service.badgeCode}
              </div>

              <div className="space-y-0.5">
                <h4 className="text-xs sm:text-sm font-semibold text-white tracking-tight">
                  {service.name}
                </h4>
                <p className="text-[11px] text-fg-subtle font-medium">
                  {service.categoryAndUsage}
                </p>
              </div>
            </div>

            {/* Right: Spend Amount & Percentage Delta */}
            <div className="text-right space-y-0.5 font-mono">
              <div className="text-xs sm:text-sm font-bold text-white">
                {service.amount}
              </div>
              <div
                className={`text-[11px] font-medium ${
                  service.deltaType === 'decrease'
                    ? 'text-emerald-400'
                    : 'text-red-400'
                }`}
              >
                {service.delta}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ================= CONNECT A BILLING ACCOUNT BUTTON ================= */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onConnectBilling}
          className="w-full py-3 px-4 rounded-2xl border border-dashed border-surface/10 hover:border-surface/20 bg-[#0E1016]/50 hover:bg-[#12141C] text-xs font-semibold text-fg-subtle hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
        >
          <Plus className="w-4 h-4 text-fg-subtle" />
          <span>Connect a billing account</span>
        </button>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const CloudInfrastructureSpendCard = InfrastructureSpendBreakdownCard;
export const CloudCostsServiceBreakdown = InfrastructureSpendBreakdownCard;
export const DevopsBillingSpendCard = InfrastructureSpendBreakdownCard;

