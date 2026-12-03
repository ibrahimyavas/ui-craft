// Ported from MyUILibrary (OutgoingPaymentsBatchTable) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Download, PauseCircle, X, ChevronLeft, ChevronRight, ChevronDown } from "@/lib/icons";

export type PaymentStatus = 'Needs approval' | 'Scheduled' | 'Paid';

export interface OutgoingPaymentRecord {
  id: string;
  vendorName: string;
  paymentCode: string; // e.g. "PAY-0182"
  owner: string;
  status: PaymentStatus;
  amount: number; // e.g. 6420
  dueDate: string; // e.g. "Aug 6"
}

export interface OutgoingPaymentsBatchTableProps {
  title?: string;
  pendingText?: string;
  initialPayments?: OutgoingPaymentRecord[];
  onHoldSelected?: (ids: string[]) => void;
  onExportSelected?: (ids: string[]) => void;
  className?: string;
}

export const DEFAULT_PAYMENTS: OutgoingPaymentRecord[] = [
  {
    id: 'pay-1',
    vendorName: 'Pilot Fiber Transit',
    paymentCode: 'PAY-0182',
    owner: 'Iris Woods',
    status: 'Needs approval',
    amount: 6420,
    dueDate: 'Aug 6',
  },
  {
    id: 'pay-2',
    vendorName: 'Granite Switchgear Supply',
    paymentCode: 'PAY-0183',
    owner: 'Niko Bryant',
    status: 'Scheduled',
    amount: 18200,
    dueDate: 'Aug 7',
  },
  {
    id: 'pay-3',
    vendorName: 'Beacon Yard Services',
    paymentCode: 'PAY-0184',
    owner: 'Marisol Vale',
    status: 'Paid',
    amount: 3140,
    dueDate: 'Aug 9',
  },
  {
    id: 'pay-4',
    vendorName: 'Atlas Thermal Controls',
    paymentCode: 'PAY-0185',
    owner: 'Jun Park',
    status: 'Scheduled',
    amount: 9880,
    dueDate: 'Aug 11',
  },
  {
    id: 'pay-5',
    vendorName: 'Silverline Security Review Partners',
    paymentCode: 'PAY-0186',
    owner: 'Mara Singh',
    status: 'Needs approval',
    amount: 2760,
    dueDate: 'Aug 15',
  },
  {
    id: 'pay-6',
    vendorName: 'Lowland Metering Group',
    paymentCode: 'PAY-0187',
    owner: 'Theo Grant',
    status: 'Paid',
    amount: 14050,
    dueDate: 'Aug 18',
  },
  {
    id: 'pay-7',
    vendorName: 'Cedarworks Freight',
    paymentCode: 'PAY-0188',
    owner: 'Asha Malik',
    status: 'Scheduled',
    amount: 5310,
    dueDate: 'Aug 20',
  },
  {
    id: 'pay-8',
    vendorName: 'Halden Instrument Rental',
    paymentCode: 'PAY-0189',
    owner: 'Camille Hart',
    status: 'Paid',
    amount: 1980,
    dueDate: 'Aug 22',
  },
  {
    id: 'pay-9',
    vendorName: 'Northwind Facilities',
    paymentCode: 'PAY-0190',
    owner: 'Iris Woods',
    status: 'Needs approval',
    amount: 22400,
    dueDate: 'Aug 25',
  },
  {
    id: 'pay-10',
    vendorName: 'Riverbend Testing Lab',
    paymentCode: 'PAY-0191',
    owner: 'Niko Bryant',
    status: 'Scheduled',
    amount: 7640,
    dueDate: 'Aug 27',
  },
];

export const OutgoingPaymentsBatchTable: React.FC<OutgoingPaymentsBatchTableProps> = ({
  title = 'Outgoing payments',
  pendingText = '28 pending',
  initialPayments = DEFAULT_PAYMENTS,
  onHoldSelected,
  onExportSelected,
  className = '',
}) => {
  // Pre-select row 1 (Pilot Fiber Transit) and row 4 (Atlas Thermal Controls) to match the screenshot
  const [selectedIds, setSelectedIds] = useState<string[]>(['pay-1', 'pay-4']);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === initialPayments.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(initialPayments.map((p) => p.id));
    }
  };

  const clearSelection = () => {
    setSelectedIds([]);
  };

  const selectedTotalAmount = initialPayments
    .filter((p) => selectedIds.includes(p.id))
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#0B0C10] text-slate-200 border border-surface/5 p-5 sm:p-7 select-none shadow-2xl ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex items-center justify-between pb-4">
        <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
          {title}
        </h2>
        <span className="text-xs font-mono text-fg-subtle">
          {pendingText}
        </span>
      </div>

      {/* ================= INSET FLOATING BATCH ACTION BANNER ================= */}
      {selectedIds.length > 0 && (
        <div className="mb-4 rounded-2xl bg-surface text-fg p-3 sm:px-4 flex flex-wrap items-center justify-between gap-3 shadow-xl transition-all duration-200 ">
          {/* Selected Count & Total Amount */}
          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold text-fg">
              {selectedIds.length} selected
            </span>
            <span className="text-fg-muted font-mono font-medium">
              ${selectedTotalAmount.toLocaleString()}
            </span>
          </div>

          {/* Action Buttons: Hold, Export, Close */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onHoldSelected?.(selectedIds)}
              className="px-3 py-1.5 rounded-xl bg-canvas-subtle hover:bg-line text-fg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <PauseCircle className="w-3.5 h-3.5 text-fg-body" />
              Hold
            </button>
            <button
              type="button"
              onClick={() => onExportSelected?.(selectedIds)}
              className="px-3 py-1.5 rounded-xl bg-canvas-subtle hover:bg-line text-fg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-fg-body" />
              Export
            </button>
            <button
              type="button"
              onClick={clearSelection}
              className="w-7 h-7 rounded-xl bg-canvas-subtle hover:bg-line text-fg-body hover:text-fg flex items-center justify-center transition-colors cursor-pointer"
              title="Clear selection"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* ================= DATA TABLE ================= */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface/5 text-fg-muted font-mono text-[11px]">
              {/* Checkbox Header */}
              <th className="py-2.5 px-3 w-10">
                <input
                  type="checkbox"
                  checked={selectedIds.length === initialPayments.length && initialPayments.length > 0}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 rounded-md border-surface/20 bg-[#161821] text-white focus:ring-0 focus:ring-offset-0 cursor-pointer accent-white"
                />
              </th>
              <th className="py-2.5 px-3 font-medium">Vendor</th>
              <th className="py-2.5 px-3 font-medium">Owner</th>
              <th className="py-2.5 px-3 font-medium">Status</th>
              <th className="py-2.5 px-3 font-medium text-right">Amount</th>
              <th className="py-2.5 px-3 font-medium text-right">Due</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface/[0.03]">
            {initialPayments.map((p) => {
              const isChecked = selectedIds.includes(p.id);
              return (
                <tr
                  key={p.id}
                  onClick={() => toggleSelect(p.id)}
                  className={`transition-colors cursor-pointer ${
                    isChecked ? 'bg-surface/[0.04]' : 'hover:bg-surface/[0.02]'
                  }`}
                >
                  {/* Row Checkbox */}
                  <td className="py-3 px-3">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}} // Handled by row click
                      className="w-4 h-4 rounded-md border-surface/20 bg-[#161821] text-white focus:ring-0 focus:ring-offset-0 cursor-pointer accent-white"
                    />
                  </td>

                  {/* Vendor Name & Code */}
                  <td className="py-3 px-3">
                    <div className="flex flex-col leading-tight">
                      <span className="font-semibold text-white">
                        {p.vendorName}
                      </span>
                      <span className="text-[10px] font-mono text-fg-muted">
                        {p.paymentCode}
                      </span>
                    </div>
                  </td>

                  {/* Owner */}
                  <td className="py-3 px-3 text-fg-subtle">
                    {p.owner}
                  </td>

                  {/* Status */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1.5 text-fg-subtle">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          p.status === 'Needs approval'
                            ? 'bg-amber-400'
                            : p.status === 'Scheduled'
                            ? 'bg-fg-subtle'
                            : 'bg-emerald-400'
                        }`}
                      />
                      <span>{p.status}</span>
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="py-3 px-3 font-mono font-bold text-white text-right">
                    ${p.amount.toLocaleString()}
                  </td>

                  {/* Due Date */}
                  <td className="py-3 px-3 font-mono text-fg-subtle text-right">
                    {p.dueDate}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ================= BOTTOM PAGINATION ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-5 border-t border-surface/5 text-xs text-fg-subtle">
        {/* Left: Rows per page selector */}
        <div className="flex items-center gap-3">
          <span>Rows per page</span>
          <div className="relative">
            <select
              value={rowsPerPage}
              onChange={(e) => setRowsPerPage(Number(e.target.value))}
              className="appearance-none bg-[#12141A] border border-surface/10 rounded-lg pl-2.5 pr-6 py-1 text-xs text-white focus:outline-none cursor-pointer"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <ChevronDown className="w-3 h-3 text-fg-subtle absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <span className="font-mono text-fg-muted">1–10 of 28</span>
        </div>

        {/* Right: Page Buttons */}
        <div className="flex items-center gap-1 self-start sm:self-auto">
          <button
            type="button"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-fg-muted hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`w-7 h-7 rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer ${
                currentPage === page
                  ? 'bg-surface text-fg font-bold shadow-xs'
                  : 'text-fg-subtle hover:text-white hover:bg-surface/5'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-fg-muted hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
            aria-label="Next page"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const OutgoingPaymentsTable = OutgoingPaymentsBatchTable;
export const BulkSelectionPaymentsTable = OutgoingPaymentsBatchTable;
export const AccountsPayableBatchTable = OutgoingPaymentsBatchTable;

