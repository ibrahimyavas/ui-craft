// Ported from MyUILibrary (SuppliersDirectoryTable) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Search, ChevronDown } from "@/lib/icons";

export type ContractStatus = 'Active' | 'Expiring' | 'Expired' | 'In review';

export interface SupplierRecord {
  id: string;
  avatarInitials: string;
  name: string;
  locationAndDate: string;
  category: string;
  contractStatus: ContractStatus;
  spendAmount: string;
  spendYoy: string;
  yoyTrend: 'positive' | 'negative' | 'neutral';
}

export interface SuppliersDirectoryTableProps {
  tableTitle?: string;
  initialSuppliers?: SupplierRecord[];
  className?: string;
}

export const DEFAULT_SUPPLIERS: SupplierRecord[] = [
  {
    id: 'sup-1',
    avatarInitials: 'NF',
    name: 'Northwind Freight Co.',
    locationAndDate: 'Rotterdam, NL · Onboarded Mar 2021',
    category: 'Logistics',
    contractStatus: 'Active',
    spendAmount: '$1,240,000',
    spendYoy: '+8.2% YoY',
    yoyTrend: 'positive',
  },
  {
    id: 'sup-2',
    avatarInitials: 'KH',
    name: 'Kraft & Hollow Packaging',
    locationAndDate: 'Portland, US · Onboarded Jul 2019',
    category: 'Packaging',
    contractStatus: 'Expiring',
    spendAmount: '$486,500',
    spendYoy: '-3.1% YoY',
    yoyTrend: 'negative',
  },
  {
    id: 'sup-3',
    avatarInitials: 'MC',
    name: 'Meridian Cloud Systems',
    locationAndDate: 'Dublin, IE · Onboarded Jan 2022',
    category: 'Cloud',
    contractStatus: 'Active',
    spendAmount: '$918,300',
    spendYoy: '+14.6% YoY',
    yoyTrend: 'positive',
  },
  {
    id: 'sup-4',
    avatarInitials: 'BA',
    name: 'Brightledger Advisory',
    locationAndDate: 'London, UK · Onboarded Sep 2020',
    category: 'Professional',
    contractStatus: 'Active',
    spendAmount: '$212,750',
    spendYoy: '+2.4% YoY',
    yoyTrend: 'positive',
  },
  {
    id: 'sup-5',
    avatarInitials: 'PL',
    name: 'Parcelworks Logistics',
    locationAndDate: 'Memphis, US · Onboarded Nov 2018',
    category: 'Logistics',
    contractStatus: 'Expired',
    spendAmount: '$74,900',
    spendYoy: '-18.9% YoY',
    yoyTrend: 'negative',
  },
  {
    id: 'sup-6',
    avatarInitials: 'AC',
    name: 'Atlas Component Works',
    locationAndDate: 'Stuttgart, DE · Onboarded Feb 2020',
    category: 'Manufacturing',
    contractStatus: 'Active',
    spendAmount: '$1,506,200',
    spendYoy: '+6.7% YoY',
    yoyTrend: 'positive',
  },
  {
    id: 'sup-7',
    avatarInitials: 'VM',
    name: 'Verdant Materials',
    locationAndDate: 'Malmö, SE · Onboarded May 2023',
    category: 'Manufacturing',
    contractStatus: 'In review',
    spendAmount: '$0',
    spendYoy: '0.0% YoY',
    yoyTrend: 'neutral',
  },
];

const CATEGORIES = [
  'All categories',
  'Logistics',
  'Packaging',
  'Cloud',
  'Professional',
  'Manufacturing',
];

export const SuppliersDirectoryTable: React.FC<SuppliersDirectoryTableProps> = ({
  tableTitle = 'Suppliers',
  initialSuppliers = DEFAULT_SUPPLIERS,
  className = '',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All categories');

  // Filter logic
  const filteredSuppliers = initialSuppliers.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.locationAndDate.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All categories' || s.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getContractDotColor = (status: ContractStatus) => {
    switch (status) {
      case 'Active':
        return 'bg-fg-subtle';
      case 'Expiring':
        return 'bg-amber-400';
      case 'Expired':
        return 'bg-red-400';
      case 'In review':
        return 'bg-fg-muted';
      default:
        return 'bg-fg-subtle';
    }
  };

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER, SEARCH & FILTER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left pb-4 border-b border-surface/5">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {tableTitle}
          </h3>
          <p className="text-xs text-fg-subtle font-mono">
            {filteredSuppliers.length} of {initialSuppliers.length} suppliers
          </p>
        </div>

        {/* Right Controls: Search bar + Category dropdown */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Bar with ⌘K Badge */}
          <div className="relative flex items-center">
            <Search className="w-3.5 h-3.5 text-fg-subtle absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name or category"
              className="pl-8 pr-10 py-1.5 rounded-xl bg-[#12141C] border border-surface/5 text-xs text-white placeholder-fg-subtle focus:outline-none focus:border-surface/20 transition-all w-52 sm:w-60"
            />
            <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#1C1F2B] text-fg-subtle border border-surface/5 pointer-events-none">
              ⌘K
            </kbd>
          </div>

          {/* Category Dropdown */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="appearance-none pl-3 pr-8 py-1.5 rounded-xl bg-[#12141C] border border-surface/5 text-xs text-white font-medium focus:outline-none focus:border-surface/20 transition-all cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-[#12141C] text-white">
                  {cat}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-fg-subtle absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* ================= SUPPLIERS TABLE ================= */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface/5 text-fg-muted font-mono text-[11px]">
              <th className="py-2.5 px-3 font-medium">SUPPLIER</th>
              <th className="py-2.5 px-4 font-medium">CATEGORY</th>
              <th className="py-2.5 px-4 font-medium">CONTRACT</th>
              <th className="py-2.5 px-4 font-medium text-right">SPEND</th>
            </tr>
          </thead>
          <tbody>
            {filteredSuppliers.map((supplier) => (
              <tr
                key={supplier.id}
                className="border-b border-surface/[0.03] hover:bg-surface/[0.02] transition-colors"
              >
                {/* SUPPLIER: Initials Avatar + Name + Subtitle */}
                <td className="py-3 px-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#141722] border border-surface/5 flex items-center justify-center font-mono font-bold text-xs text-fg-subtle shrink-0">
                      {supplier.avatarInitials}
                    </div>
                    <div className="space-y-0.5">
                      <div className="font-semibold text-white text-xs sm:text-sm tracking-tight">
                        {supplier.name}
                      </div>
                      <div className="text-[11px] text-fg-subtle">
                        {supplier.locationAndDate}
                      </div>
                    </div>
                  </div>
                </td>

                {/* CATEGORY */}
                <td className="py-3 px-4 font-medium text-fg-subtle">
                  {supplier.category}
                </td>

                {/* CONTRACT: Status dot + label */}
                <td className="py-3 px-4">
                  <div className="inline-flex items-center gap-1.5">
                    <span
                      className={`w-2 h-2 rounded-full ${getContractDotColor(
                        supplier.contractStatus
                      )}`}
                    />
                    <span className="text-fg-subtle font-medium">
                      {supplier.contractStatus}
                    </span>
                  </div>
                </td>

                {/* SPEND: Amount + YoY growth */}
                <td className="py-3 px-4 text-right font-mono">
                  <div className="font-bold text-white text-xs sm:text-sm">
                    {supplier.spendAmount}
                  </div>
                  <div
                    className={`text-[11px] font-medium ${
                      supplier.yoyTrend === 'positive'
                        ? 'text-emerald-400'
                        : supplier.yoyTrend === 'negative'
                        ? 'text-red-400'
                        : 'text-fg-muted'
                    }`}
                  >
                    {supplier.spendYoy}
                  </div>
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
export const VendorProcurementTable = SuppliersDirectoryTable;
export const EnterpriseSuppliersList = SuppliersDirectoryTable;
export const B2BSuppliersSpendTable = SuppliersDirectoryTable;

