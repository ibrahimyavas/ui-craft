// Ported from MyUILibrary (DealPipelineCrmTable) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Search, Plus } from "@/lib/icons";

export type DealStage = 'Negotiation' | 'Proposal' | 'Qualified' | 'Won';

export interface DealRecord {
  id: string;
  dealName: string;
  companyName: string;
  stage: DealStage;
  ownerInitials: string;
  ownerName: string;
  value: number;
  probability: number;
  closeDate: string;
}

export interface DealPipelineCrmTableProps {
  pipelineTitle?: string;
  initialDeals?: DealRecord[];
  className?: string;
}

export const DEFAULT_DEALS: DealRecord[] = [
  {
    id: 'deal-1',
    dealName: 'Harborline renewal',
    companyName: 'Harborline Supply',
    stage: 'Negotiation',
    ownerInitials: 'AO',
    ownerName: 'Amara Osei',
    value: 48000,
    probability: 70,
    closeDate: 'Aug 14',
  },
  {
    id: 'deal-2',
    dealName: 'Meridian expansion',
    companyName: 'Meridian Labs',
    stage: 'Proposal',
    ownerInitials: 'RP',
    ownerName: 'Raj Patel',
    value: 32000,
    probability: 55,
    closeDate: 'Aug 22',
  },
  {
    id: 'deal-3',
    dealName: 'Kestrel pilot',
    companyName: 'Kestrel Robotics',
    stage: 'Qualified',
    ownerInitials: 'LF',
    ownerName: 'Lena Fischer',
    value: 12000,
    probability: 30,
    closeDate: 'Sep 03',
  },
  {
    id: 'deal-4',
    dealName: 'Foxglove migration',
    companyName: 'Foxglove Media',
    stage: 'Negotiation',
    ownerInitials: 'MB',
    ownerName: 'Marco Bianchi',
    value: 76000,
    probability: 80,
    closeDate: 'Aug 09',
  },
  {
    id: 'deal-5',
    dealName: 'Cobalt upsell',
    companyName: 'Cobalt Health',
    stage: 'Proposal',
    ownerInitials: 'RP',
    ownerName: 'Raj Patel',
    value: 21000,
    probability: 50,
    closeDate: 'Aug 28',
  },
  {
    id: 'deal-6',
    dealName: 'Rivermark deal',
    companyName: 'Rivermark Foods',
    stage: 'Won',
    ownerInitials: 'LF',
    ownerName: 'Lena Fischer',
    value: 54000,
    probability: 100,
    closeDate: 'Jul 30',
  },
  {
    id: 'deal-7',
    dealName: 'Two Rivers expansion',
    companyName: 'Two Rivers Coffee',
    stage: 'Qualified',
    ownerInitials: 'MB',
    ownerName: 'Marco Bianchi',
    value: 15500,
    probability: 35,
    closeDate: 'Sep 11',
  },
  {
    id: 'deal-8',
    dealName: 'Stonepath platform',
    companyName: 'Stonepath Systems',
    stage: 'Negotiation',
    ownerInitials: 'AO',
    ownerName: 'Amara Osei',
    value: 120000,
    probability: 65,
    closeDate: 'Aug 05',
  },
  {
    id: 'deal-9',
    dealName: 'Silt & Vine renewal',
    companyName: 'Silt & Vine',
    stage: 'Proposal',
    ownerInitials: 'LF',
    ownerName: 'Lena Fischer',
    value: 28000,
    probability: 60,
    closeDate: 'Aug 19',
  },
  {
    id: 'deal-10',
    dealName: 'Skyward rollout',
    companyName: 'Skyward Air',
    stage: 'Negotiation',
    ownerInitials: 'AO',
    ownerName: 'Amara Osei',
    value: 95000,
    probability: 75,
    closeDate: 'Aug 12',
  },
  {
    id: 'deal-11',
    dealName: 'Marginalia upgrade',
    companyName: 'Marginalia Press',
    stage: 'Qualified',
    ownerInitials: 'RP',
    ownerName: 'Raj Patel',
    value: 18000,
    probability: 40,
    closeDate: 'Sep 08',
  },
  {
    id: 'deal-12',
    dealName: 'Longitude booking suite',
    companyName: 'Longitude Travel',
    stage: 'Proposal',
    ownerInitials: 'LF',
    ownerName: 'Lena Fischer',
    value: 24500,
    probability: 45,
    closeDate: 'Aug 30',
  },
  {
    id: 'deal-13',
    dealName: 'Thornbury financing',
    companyName: 'Thornbury Bank',
    stage: 'Won',
    ownerInitials: 'MB',
    ownerName: 'Marco Bianchi',
    value: 67000,
    probability: 100,
    closeDate: 'Jul 28',
  },
  {
    id: 'deal-14',
    dealName: 'Fine Arts curriculum',
    companyName: 'Fine Arts Collective',
    stage: 'Qualified',
    ownerInitials: 'RP',
    ownerName: 'Raj Patel',
    value: 13500,
    probability: 25,
    closeDate: 'Sep 14',
  },
];

export const DealPipelineCrmTable: React.FC<DealPipelineCrmTableProps> = ({
  pipelineTitle = 'Deal pipeline',
  initialDeals = DEFAULT_DEALS,
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState<'All deals' | 'My deals' | 'Late stage' | 'High value'>('All deals');
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate weighted value
  const totalWeighted = initialDeals.reduce(
    (sum, d) => sum + (d.value * d.probability) / 100,
    0
  );

  const filteredDeals = initialDeals.filter((d) => {
    const matchesSearch =
      d.dealName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.ownerName.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeTab === 'Late stage') return d.stage === 'Negotiation' || d.stage === 'Won';
    if (activeTab === 'High value') return d.value >= 50000;
    if (activeTab === 'My deals') return d.ownerName.includes('Amara');

    return true;
  });

  const getStageColor = (stage: DealStage) => {
    switch (stage) {
      case 'Won':
        return 'bg-emerald-400';
      case 'Negotiation':
        return 'bg-amber-400';
      case 'Proposal':
        return 'bg-sky-400';
      case 'Qualified':
        return 'bg-fg-subtle';
      default:
        return 'bg-fg-subtle';
    }
  };

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-5 ${className}`}
    >
      {/* ================= TOP HEADER & VIEW TABS ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left pb-2">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {pipelineTitle}
          </h3>
          <p className="text-xs text-fg-subtle font-mono">
            {filteredDeals.length} of {initialDeals.length} deals · ${Math.round(totalWeighted).toLocaleString()} weighted
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center bg-[#12141C] p-1 rounded-xl border border-surface/5 self-start sm:self-auto">
          {(['All deals', 'My deals', 'Late stage', 'High value'] as const).map((tab) => (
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
      </div>

      {/* ================= SEARCH & FILTER SUB-BAR ================= */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-3.5 h-3.5 text-fg-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search deals or companies..."
            className="w-full pl-8 pr-3.5 py-1.5 rounded-xl bg-[#12141C] border border-surface/5 text-xs text-white placeholder-fg-subtle focus:outline-none focus:border-surface/20 transition-all"
          />
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface/10 hover:border-surface/20 bg-[#12141C] text-xs font-semibold text-fg-subtle hover:text-white transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add filter</span>
        </button>
      </div>

      {/* ================= DATA TABLE ================= */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface/5 text-fg-muted font-mono text-[11px]">
              <th className="py-2.5 px-3 font-medium">DEAL & COMPANY</th>
              <th className="py-2.5 px-4 font-medium">STAGE</th>
              <th className="py-2.5 px-4 font-medium">OWNER</th>
              <th className="py-2.5 px-4 font-medium text-right">VALUE</th>
              <th className="py-2.5 px-4 font-medium text-right">PROBABILITY</th>
              <th className="py-2.5 px-4 font-medium text-right">CLOSE DATE</th>
            </tr>
          </thead>
          <tbody>
            {filteredDeals.map((deal) => (
              <tr
                key={deal.id}
                className="border-b border-surface/[0.03] hover:bg-surface/[0.02] transition-colors"
              >
                {/* DEAL & COMPANY */}
                <td className="py-3 px-3">
                  <div className="space-y-0.5">
                    <div className="font-semibold text-white text-xs tracking-tight">
                      {deal.dealName}
                    </div>
                    <div className="text-[11px] text-fg-subtle">
                      {deal.companyName}
                    </div>
                  </div>
                </td>

                {/* STAGE */}
                <td className="py-3 px-4">
                  <div className="inline-flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${getStageColor(deal.stage)}`} />
                    <span className="text-fg-subtle font-medium">
                      {deal.stage}
                    </span>
                  </div>
                </td>

                {/* OWNER */}
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#181B26] border border-surface/5 flex items-center justify-center font-mono text-[10px] font-bold text-fg-subtle">
                      {deal.ownerInitials}
                    </div>
                    <span className="text-fg-subtle font-medium">
                      {deal.ownerName}
                    </span>
                  </div>
                </td>

                {/* VALUE */}
                <td className="py-3 px-4 text-right font-mono font-bold text-white text-xs">
                  ${deal.value.toLocaleString()}
                </td>

                {/* PROBABILITY */}
                <td className="py-3 px-4 text-right font-mono text-fg-subtle text-xs">
                  {deal.probability}%
                </td>

                {/* CLOSE DATE */}
                <td className="py-3 px-4 text-right font-mono text-fg-subtle text-xs">
                  {deal.closeDate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const SalesPipelineCrmTable = DealPipelineCrmTable;
export const RevenueOpportunitiesTable = DealPipelineCrmTable;
export const CrmDealsLedgerTable = DealPipelineCrmTable;

