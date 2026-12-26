// Ported from MyUILibrary (AccountsDataTable) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Search, Download, Columns, ChevronDown } from "@/lib/icons";

export type AccountPlan = 'Enterprise' | 'Scale' | 'Growth';
export type AccountStatus = 'Active' | 'Needs review' | 'Paused';

export interface AccountRecord {
  id: string;
  name: string;
  owner: string;
  plan: AccountPlan;
  status: AccountStatus;
  region: 'North America' | 'APAC' | 'EMEA' | 'LATAM';
  mrr: number; // in dollars e.g. 26740
  renewal: string; // e.g. "Nov 4"
}

export interface AccountsDataTableProps {
  tableTitle?: string;
  accounts?: AccountRecord[];
  onExport?: () => void;
  onAccountClick?: (acc: AccountRecord) => void;
  className?: string;
}

export const DEFAULT_ACCOUNTS: AccountRecord[] = [
  {
    id: 'acc-1',
    name: 'Vantage Grid Systems',
    owner: 'Priya Rao',
    plan: 'Enterprise',
    status: 'Active',
    region: 'North America',
    mrr: 26740,
    renewal: 'Nov 4',
  },
  {
    id: 'acc-2',
    name: 'Longleaf Clinical Research Network International',
    owner: 'Ari Chen',
    plan: 'Enterprise',
    status: 'Active',
    region: 'APAC',
    mrr: 22190,
    renewal: 'Sep 19',
  },
  {
    id: 'acc-3',
    name: 'Redwood Payments',
    owner: 'Jun Park',
    plan: 'Enterprise',
    status: 'Needs review',
    region: 'North America',
    mrr: 19870,
    renewal: 'Nov 29',
  },
  {
    id: 'acc-4',
    name: 'Sable Ridge Energy',
    owner: 'Mina Kapoor',
    plan: 'Enterprise',
    status: 'Needs review',
    region: 'EMEA',
    mrr: 18420,
    renewal: 'Aug 12',
  },
  {
    id: 'acc-5',
    name: 'Harbor & Vale Freight',
    owner: 'Marcus Lund',
    plan: 'Scale',
    status: 'Active',
    region: 'EMEA',
    mrr: 11230,
    renewal: 'Nov 11',
  },
  {
    id: 'acc-6',
    name: 'North Pier Robotics',
    owner: 'Tomasz Nowak',
    plan: 'Scale',
    status: 'Active',
    region: 'North America',
    mrr: 9860,
    renewal: 'Sep 3',
  },
  {
    id: 'acc-7',
    name: 'Kite Harbor Logistics',
    owner: 'Devon Okafor',
    plan: 'Scale',
    status: 'Active',
    region: 'LATAM',
    mrr: 7540,
    renewal: 'Oct 8',
  },
  {
    id: 'acc-8',
    name: 'Tidewater Instruments',
    owner: 'Sofia Martins',
    plan: 'Growth',
    status: 'Active',
    region: 'APAC',
    mrr: 5620,
    renewal: 'Nov 18',
  },
  {
    id: 'acc-9',
    name: 'Cobalt Field Labs',
    owner: 'Rhea Flores',
    plan: 'Growth',
    status: 'Paused',
    region: 'North America',
    mrr: 4210,
    renewal: 'Oct 1',
  },
  {
    id: 'acc-10',
    name: 'Mossbank Archive Trust',
    owner: 'Lena Ortiz',
    plan: 'Growth',
    status: 'Needs review',
    region: 'EMEA',
    mrr: 3980,
    renewal: 'Oct 22',
  },
];

export const AccountsDataTable: React.FC<AccountsDataTableProps> = ({
  tableTitle = 'Accounts',
  accounts = DEFAULT_ACCOUNTS,
  onExport,
  onAccountClick,
  className = '',
}) => {
  const [search, setSearch] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<'All' | AccountPlan>('All');
  const [sortDesc, setSortDesc] = useState(true);

  const filtered = accounts
    .filter((acc) => {
      const matchesSearch =
        acc.name.toLowerCase().includes(search.toLowerCase()) ||
        acc.owner.toLowerCase().includes(search.toLowerCase()) ||
        acc.region.toLowerCase().includes(search.toLowerCase());
      const matchesPlan = selectedPlan === 'All' || acc.plan === selectedPlan;
      return matchesSearch && matchesPlan;
    })
    .sort((a, b) => (sortDesc ? b.mrr - a.mrr : a.mrr - b.mrr));

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#0B0C10] text-slate-200 border border-surface/5 p-5 sm:p-7 select-none shadow-2xl ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex items-center justify-between pb-5 border-b border-surface/5">
        <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
          {tableTitle}
        </h2>
        <button
          type="button"
          onClick={onExport}
          className="px-3 py-1.5 rounded-xl bg-[#14161F] hover:bg-[#1C1F2B] border border-surface/10 text-xs font-semibold text-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
        >
          <Download className="w-3.5 h-3.5 text-fg-subtle" />
          Export
        </button>
      </div>

      {/* ================= FILTER & CONTROLS BAR ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4">
        {/* Search & Plan Pills */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Box */}
          <div className="relative w-48 sm:w-60">
            <Search className="w-3.5 h-3.5 text-fg-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search accounts"
              className="w-full bg-[#12141A] text-xs text-white placeholder-fg-subtle rounded-xl pl-8 pr-3 py-1.5 border border-surface/5 focus:outline-none focus:border-surface/20 transition-colors"
            />
          </div>

          {/* Plan Filter Tabs */}
          <div className="flex items-center bg-[#12141A] p-1 rounded-xl border border-surface/5">
            {(['All', 'Enterprise', 'Scale', 'Growth'] as const).map((plan) => {
              const isSelected = selectedPlan === plan;
              return (
                <button
                  key={plan}
                  type="button"
                  onClick={() => setSelectedPlan(plan)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-surface text-fg font-bold shadow-xs'
                      : 'text-fg-subtle hover:text-white'
                  }`}
                >
                  {plan === 'All' ? 'All plans' : plan}
                </button>
              );
            })}
          </div>
        </div>

        {/* Columns Dropdown Button */}
        <button
          type="button"
          className="px-3 py-1.5 rounded-xl bg-[#12141A] hover:bg-[#1A1D26] border border-surface/5 text-xs font-medium text-fg-subtle transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Columns className="w-3.5 h-3.5 text-fg-subtle" />
          Columns
          <ChevronDown className="w-3 h-3 text-fg-muted" />
        </button>
      </div>

      {/* ================= DATA TABLE CONTAINER ================= */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface/5 text-fg-muted font-mono text-[11px]">
              <th className="py-2.5 px-3 font-medium">Account</th>
              <th className="py-2.5 px-3 font-medium">Owner</th>
              <th className="py-2.5 px-3 font-medium">Plan</th>
              <th className="py-2.5 px-3 font-medium">Status</th>
              <th className="py-2.5 px-3 font-medium">Region</th>
              <th
                className="py-2.5 px-3 font-medium text-right cursor-pointer hover:text-white"
                onClick={() => setSortDesc(!sortDesc)}
              >
                <div className="inline-flex items-center gap-1">
                  <span>MRR</span>
                  <ChevronDown className={`w-3 h-3 transition-transform ${sortDesc ? '' : 'rotate-180'}`} />
                </div>
              </th>
              <th className="py-2.5 px-3 font-medium text-right">Renewal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface/[0.03]">
            {filtered.map((acc) => (
              <tr
                key={acc.id}
                onClick={() => onAccountClick?.(acc)}
                className="hover:bg-surface/[0.02] transition-colors cursor-pointer group"
              >
                {/* Account Name */}
                <td className="py-3 px-3 font-semibold text-white group-hover:text-blue-200">
                  {acc.name}
                </td>

                {/* Owner */}
                <td className="py-3 px-3 text-fg-subtle">
                  {acc.owner}
                </td>

                {/* Plan */}
                <td className="py-3 px-3 text-fg-subtle font-mono text-[11px]">
                  {acc.plan}
                </td>

                {/* Status Dot */}
                <td className="py-3 px-3">
                  <div className="flex items-center gap-1.5 text-fg-subtle">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        acc.status === 'Active'
                          ? 'bg-emerald-400'
                          : acc.status === 'Needs review'
                          ? 'bg-amber-400'
                          : 'bg-fg-muted'
                      }`}
                    />
                    <span>{acc.status}</span>
                  </div>
                </td>

                {/* Region */}
                <td className="py-3 px-3 text-fg-subtle">
                  {acc.region}
                </td>

                {/* MRR */}
                <td className="py-3 px-3 font-mono font-bold text-white text-right">
                  ${acc.mrr.toLocaleString()}
                </td>

                {/* Renewal */}
                <td className="py-3 px-3 font-mono text-fg-subtle text-right">
                  {acc.renewal}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= FOOTER COUNT ================= */}
      <div className="pt-4 mt-2 border-t border-surface/5 text-left">
        <span className="text-[11px] font-mono text-fg-muted">
          Showing {filtered.length} of {accounts.length} accounts
        </span>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const EnterpriseAccountsTable = AccountsDataTable;
export const SubscriptionAccountsGrid = AccountsDataTable;
export const AccountsPlanFilterTable = AccountsDataTable;

