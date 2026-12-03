// Ported from MyUILibrary (CustomerTransactionsTable) onto kit tokens.
import * as React from "react";
import { useState, useMemo } from "react";
import { Search, ArrowUpDown } from "@/lib/icons";

export type PaymentStatus = 'Completed' | 'Pending' | 'Failed';

export interface TransactionRecord {
  id: string;
  customerName: string;
  avatarUrl: string;
  product: string;
  price: number;
  paymentType: 'Credit Card' | 'PayPal' | 'Bank Transfer' | 'Stripe' | string;
  status: PaymentStatus;
  date: string;
}

export interface CustomerTransactionsTableProps {
  initialData?: TransactionRecord[];
  showSearch?: boolean;
  showStatusFilter?: boolean;
  onRowClick?: (record: TransactionRecord) => void;
  className?: string;
}

export const DEFAULT_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'PAY-001',
    customerName: 'John Doe',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    product: 'Premium Plan',
    price: 99.0,
    paymentType: 'Credit Card',
    status: 'Completed',
    date: 'Jan 15, 2024',
  },
  {
    id: 'PAY-002',
    customerName: 'Jane Smith',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    product: 'Basic Plan',
    price: 29.0,
    paymentType: 'PayPal',
    status: 'Completed',
    date: 'Jan 16, 2024',
  },
  {
    id: 'PAY-003',
    customerName: 'Mike Johnson',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    product: 'Enterprise Plan',
    price: 299.0,
    paymentType: 'Bank Transfer',
    status: 'Pending',
    date: 'Jan 17, 2024',
  },
  {
    id: 'PAY-004',
    customerName: 'Sarah Wilson',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    product: 'Premium Plan',
    price: 99.0,
    paymentType: 'Stripe',
    status: 'Completed',
    date: 'Jan 18, 2024',
  },
  {
    id: 'PAY-005',
    customerName: 'David Brown',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    product: 'Basic Plan',
    price: 29.0,
    paymentType: 'Credit Card',
    status: 'Failed',
    date: 'Jan 19, 2024',
  },
  {
    id: 'PAY-006',
    customerName: 'Emily Davis',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    product: 'Premium Plan',
    price: 99.0,
    paymentType: 'PayPal',
    status: 'Completed',
    date: 'Jan 20, 2024',
  },
];

export const CustomerTransactionsTable: React.FC<CustomerTransactionsTableProps> = ({
  initialData = DEFAULT_TRANSACTIONS,
  showSearch = true,
  showStatusFilter = true,
  onRowClick,
  className = '',
}) => {
  const [data] = useState<TransactionRecord[]>(initialData);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | PaymentStatus>('All');
  const [sortAsc, setSortAsc] = useState<boolean | null>(null);

  const filteredData = useMemo(() => {
    return data
      .filter((item) => {
        const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
          !q ||
          item.id.toLowerCase().includes(q) ||
          item.customerName.toLowerCase().includes(q) ||
          item.product.toLowerCase().includes(q) ||
          item.paymentType.toLowerCase().includes(q);
        return matchesStatus && matchesSearch;
      })
      .sort((a, b) => {
        if (sortAsc === null) return 0;
        return sortAsc ? a.price - b.price : b.price - a.price;
      });
  }, [data, searchQuery, statusFilter, sortAsc]);

  const renderStatusBadge = (status: PaymentStatus) => {
    switch (status) {
      case 'Completed':
        return (
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold bg-fg text-canvas shadow-2xs">
            Completed
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-medium bg-canvas-subtle text-fg-body border border-line/60 ">
            Pending
          </span>
        );
      case 'Failed':
        return (
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold bg-red-600 text-white shadow-2xs">
            Failed
          </span>
        );
    }
  };

  return (
    <div
      className={`w-full max-w-5xl mx-auto bg-surface rounded-3xl border border-line/80 shadow-xl overflow-hidden select-none ${className}`}
    >
      {/* 1. Header Toolbar (Arama ve Filtreler) */}
      {(showSearch || showStatusFilter) && (
        <div className="p-5 sm:p-6 border-b border-line flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Search bar */}
          {showSearch && (
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search transactions..."
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-surface-muted border border-line text-fg placeholder:text-fg-subtle focus:outline-none focus:border-line-strong transition-colors"
              />
            </div>
          )}

          {/* Status filters */}
          {showStatusFilter && (
            <div className="flex items-center gap-1.5 p-1 bg-canvas-subtle rounded-xl border border-line/60 ">
              {(['All', 'Completed', 'Pending', 'Failed'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    statusFilter === st
                      ? 'bg-surface text-fg shadow-xs'
                      : 'text-fg-muted hover:text-fg '
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. Responsive Table View */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-line text-[11px] font-semibold text-fg-subtle uppercase tracking-wider">
              <th className="py-4 px-6">ID</th>
              <th className="py-4 px-6">Customer</th>
              <th className="py-4 px-6">Product</th>
              <th
                className="py-4 px-6 cursor-pointer hover:text-fg transition-colors"
                onClick={() => setSortAsc(sortAsc === null ? true : !sortAsc)}
              >
                <div className="flex items-center gap-1">
                  <span>Price</span>
                  <ArrowUpDown className="w-3 h-3 text-fg-subtle" />
                </div>
              </th>
              <th className="py-4 px-6">Payment Type</th>
              <th className="py-4 px-6 text-center">Status</th>
              <th className="py-4 px-6 text-right">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-xs font-sans">
            {filteredData.map((row) => (
              <tr
                key={row.id}
                onClick={() => onRowClick?.(row)}
                className="hover:bg-surface-muted/80 transition-colors cursor-pointer group"
              >
                {/* ID */}
                <td className="py-4 px-6 font-mono font-medium text-fg-muted ">
                  {row.id}
                </td>

                {/* Customer: Avatar + Name */}
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <img
                      src={row.avatarUrl}
                      alt={row.customerName}
                      className="w-8 h-8 rounded-full object-cover border border-line shrink-0 shadow-2xs"
                    />
                    <span className="font-semibold text-fg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {row.customerName}
                    </span>
                  </div>
                </td>

                {/* Product */}
                <td className="py-4 px-6 text-fg-body font-medium">
                  {row.product}
                </td>

                {/* Price */}
                <td className="py-4 px-6 font-bold text-fg ">
                  ${row.price.toFixed(2)}
                </td>

                {/* Payment Type */}
                <td className="py-4 px-6 text-fg-body font-medium">
                  {row.paymentType}
                </td>

                {/* Status Pill Badge */}
                <td className="py-4 px-6 text-center whitespace-nowrap">
                  {renderStatusBadge(row.status)}
                </td>

                {/* Date */}
                <td className="py-4 px-6 text-right font-medium text-fg-subtle ">
                  {row.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredData.length === 0 && (
          <div className="py-12 text-center text-fg-subtle text-xs font-sans">
            Eşleşen herhangi bir işlem bulunamadı.
          </div>
        )}
      </div>

      {/* 3. Footer Summary */}
      <div className="p-4 sm:p-5 border-t border-line flex items-center justify-between text-[11px] font-sans text-fg-subtle ">
        <span>Toplam {filteredData.length} işlem listelendi</span>
        <span>
          Toplam Tutar: $
          {filteredData.reduce((acc, curr) => acc + curr.price, 0).toFixed(2)}
        </span>
      </div>
    </div>
  );
};

