// Ported from MyUILibrary (StaffDirectoryTable) onto kit tokens.
import * as React from "react";
import { useState, useMemo } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown } from "@/lib/icons";

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  company: string;
  occupation: string;
  dividend: number;
}

export interface StaffDirectoryTableProps {
  initialStaff?: StaffMember[];
  rowsPerPageOptions?: number[];
  onRowClick?: (member: StaffMember) => void;
  className?: string;
}

export const DEFAULT_STAFF_DATA: StaffMember[] = [
  {
    id: '1',
    name: 'Sophia Johnson',
    email: 'sophia@meta.com',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    company: 'Meta',
    occupation: 'Designer',
    dividend: 7654.9,
  },
  {
    id: '2',
    name: 'Robert Smith',
    email: 'robert@openai.com',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    company: 'OpenAI',
    occupation: 'CTO',
    dividend: 4321.87,
  },
  {
    id: '3',
    name: 'Olivia Brown',
    email: 'olivia@lvmh.fr',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    company: 'LVMH',
    occupation: 'Data Scientist',
    dividend: 7245.1,
  },
  {
    id: '4',
    name: 'Michael Clark',
    email: 'michael@mit.edu',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    company: 'MIT',
    occupation: 'Engineer',
    dividend: 5214.68,
  },
  {
    id: '5',
    name: 'Lucas Walker',
    email: 'lucas@tesla.com',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80',
    company: 'Tesla',
    occupation: 'Developer',
    dividend: 3198.65,
  },
  {
    id: '6',
    name: 'Emma Watson',
    email: 'emma@apple.com',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    company: 'Apple',
    occupation: 'Product Lead',
    dividend: 8430.2,
  },
  {
    id: '7',
    name: 'Alexander Wright',
    email: 'alex@stripe.com',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80',
    company: 'Stripe',
    occupation: 'Architect',
    dividend: 6890.0,
  },
];

export const StaffDirectoryTable: React.FC<StaffDirectoryTableProps> = ({
  initialStaff = DEFAULT_STAFF_DATA,
  rowsPerPageOptions = [5, 10, 20],
  onRowClick,
  className = '',
}) => {
  const [data] = useState<StaffMember[]>(initialStaff);
  const [sortField, setSortField] = useState<keyof StaffMember>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const handleSort = (field: keyof StaffMember) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const sortedData = useMemo(() => {
    return [...data].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = (bVal as string).toLowerCase();
      }
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortField, sortOrder]);

  const totalPages = Math.ceil(sortedData.length / rowsPerPage);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return sortedData.slice(start, start + rowsPerPage);
  }, [sortedData, currentPage, rowsPerPage]);

  return (
    <div
      className={`w-full max-w-5xl mx-auto bg-surface rounded-3xl border border-line/90 shadow-xl overflow-hidden select-none font-sans ${className}`}
    >
      {/* 1. Table View */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-line text-[11px] font-semibold text-fg-subtle ">
              {/* Staff */}
              <th
                className="py-4 px-6 cursor-pointer hover:text-fg transition-colors"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center gap-1">
                  <span>Staff</span>
                  <ChevronsUpDown className="w-3 h-3 text-fg-subtle" />
                </div>
              </th>

              {/* Company */}
              <th
                className="py-4 px-6 cursor-pointer hover:text-fg transition-colors"
                onClick={() => handleSort('company')}
              >
                <div className="flex items-center gap-1">
                  <span>Company</span>
                  <ChevronsUpDown className="w-3 h-3 text-fg-subtle" />
                </div>
              </th>

              {/* Occupation */}
              <th
                className="py-4 px-6 cursor-pointer hover:text-fg transition-colors"
                onClick={() => handleSort('occupation')}
              >
                <div className="flex items-center gap-1">
                  <span>Occupation</span>
                  <ChevronsUpDown className="w-3 h-3 text-fg-subtle" />
                </div>
              </th>

              {/* Dividend */}
              <th
                className="py-4 px-6 cursor-pointer hover:text-fg transition-colors text-right"
                onClick={() => handleSort('dividend')}
              >
                <div className="flex items-center justify-end gap-1">
                  <span>Dividend</span>
                  <ChevronsUpDown className="w-3 h-3 text-fg-subtle" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-xs font-sans">
            {paginatedData.map((row) => (
              <tr
                key={row.id}
                onClick={() => onRowClick?.(row)}
                className="hover:bg-surface-muted/70 transition-colors cursor-pointer group"
              >
                {/* Staff (Avatar + Name + Email) */}
                <td className="py-3.5 px-6">
                  <div className="flex items-center gap-3">
                    <img
                      src={row.avatarUrl}
                      alt={row.name}
                      className="w-8 h-8 rounded-full object-cover border border-line shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-fg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {row.name}
                      </p>
                      <p className="text-[11px] text-fg-subtle truncate">
                        {row.email}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Company */}
                <td className="py-3.5 px-6 text-fg-body font-medium">
                  {row.company}
                </td>

                {/* Occupation */}
                <td className="py-3.5 px-6 text-fg-body font-medium">
                  {row.occupation}
                </td>

                {/* Dividend */}
                <td className="py-3.5 px-6 font-bold text-fg text-right font-mono">
                  ${row.dividend.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 2. Footer Pagination Toolbar (Görseldeki Sayfalama Çubuğu) */}
      <div className="p-4 sm:p-5 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-fg-muted ">
        {/* Left: Rows per page selector */}
        <div className="flex items-center gap-2">
          <span>Rows per page:</span>
          <div className="relative">
            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="appearance-none bg-surface-muted border border-line rounded-lg px-2.5 py-1 pr-6 text-xs text-fg focus:outline-none cursor-pointer"
            >
              {rowsPerPageOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 text-fg-subtle pointer-events-none" />
          </div>
        </div>

        {/* Right: Page numbers and prev/next chevrons */}
        <div className="flex items-center gap-4">
          <span>
            {Math.min((currentPage - 1) * rowsPerPage + 1, sortedData.length)} -{' '}
            {Math.min(currentPage * rowsPerPage, sortedData.length)} of {sortedData.length}
          </span>

          <div className="flex items-center gap-1">
            {/* Prev Page */}
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              className="p-1 rounded-md hover:bg-canvas-subtle disabled:opacity-30 disabled:pointer-events-none cursor-pointer text-fg-muted"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Page Buttons (1, 2, 3) */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setCurrentPage(p)}
                className={`w-6 h-6 rounded-md text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                  currentPage === p
                    ? 'text-fg font-bold bg-canvas-subtle '
                    : 'text-fg-subtle hover:text-fg '
                }`}
              >
                {p}
              </button>
            ))}

            {/* Next Page */}
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              className="p-1 rounded-md hover:bg-canvas-subtle disabled:opacity-30 disabled:pointer-events-none cursor-pointer text-fg-muted"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

