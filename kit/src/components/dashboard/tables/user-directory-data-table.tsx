// Ported from MyUILibrary (UserDirectoryDataTable) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ChevronLeft, ChevronRight, ChevronDown } from "@/lib/icons";

export interface UserDirectoryItem {
  id: string;
  name: string;
  avatar: string;
  email: string;
  location: string;
  joined: string;
}

export const DEFAULT_USER_DIRECTORY: UserDirectoryItem[] = [
  {
    id: 'u-1',
    name: 'Sophia Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    email: 'sophia@meta.com',
    location: 'Toronto, Canada',
    joined: '2018-03-12',
  },
  {
    id: 'u-2',
    name: 'Robert Smith',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    email: 'robert@openai.com',
    location: 'London, UK',
    joined: '2020-07-28',
  },
  {
    id: 'u-3',
    name: 'Olivia Brown',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    email: 'olivia@bmw.fr',
    location: 'Paris, France',
    joined: '2019-09-17',
  },
  {
    id: 'u-4',
    name: 'Michael Clark',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    email: 'michael@eni.it',
    location: 'Milan, Italy',
    joined: '2022-02-11',
  },
  {
    id: 'u-5',
    name: 'Lucas Walker',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    email: 'lucas@tesla.com',
    location: 'Sydney, Australia',
    joined: '2022-01-18',
  },
  {
    id: 'u-6',
    name: 'Emma Watson',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
    email: 'emma@apple.com',
    location: 'San Francisco, USA',
    joined: '2021-04-14',
  },
  {
    id: 'u-7',
    name: 'Daniel Lee',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    email: 'daniel@samsung.kr',
    location: 'Seoul, South Korea',
    joined: '2020-11-03',
  },
  {
    id: 'u-8',
    name: 'Sarah Connor',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    email: 'sarah@cyberdyne.io',
    location: 'Austin, USA',
    joined: '2023-05-22',
  },
  {
    id: 'u-9',
    name: 'James Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    email: 'james@spotify.se',
    location: 'Stockholm, Sweden',
    joined: '2021-08-09',
  },
  {
    id: 'u-10',
    name: 'Aria Stark',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    email: 'aria@winterfell.org',
    location: 'Edinburgh, UK',
    joined: '2019-12-01',
  },
  {
    id: 'u-11',
    name: 'Alexander Wright',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    email: 'alex@deepmind.com',
    location: 'London, UK',
    joined: '2022-09-15',
  },
  {
    id: 'u-12',
    name: 'Chloe Bennett',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    email: 'chloe@marvel.com',
    location: 'Los Angeles, USA',
    joined: '2023-01-10',
  },
];

export interface UserDirectoryDataTableProps {
  users?: UserDirectoryItem[];
  defaultRowsPerPage?: number;
  onRowClick?: (user: UserDirectoryItem) => void;
  className?: string;
}

export const UserDirectoryDataTable: React.FC<UserDirectoryDataTableProps> = ({
  users = DEFAULT_USER_DIRECTORY,
  defaultRowsPerPage = 5,
  onRowClick,
  className = '',
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(defaultRowsPerPage);

  const totalPages = Math.ceil(users.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentUsers = users.slice(startIndex, startIndex + rowsPerPage);
  const endIndex = Math.min(startIndex + rowsPerPage, users.length);

  const handlePageChange = (p: number) => {
    if (p >= 1 && p <= totalPages) {
      setCurrentPage(p);
    }
  };

  return (
    <div
      className={`w-full max-w-4xl mx-auto bg-surface rounded-2xl border border-line/90 shadow-xs select-none font-sans overflow-hidden ${className}`}
    >
      {/* 1. Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          {/* Table Header matching user screenshot */}
          <thead>
            <tr className="border-b border-line text-[11px] font-semibold text-fg-subtle uppercase tracking-wider">
              <th className="py-3 px-6">Name</th>
              <th className="py-3 px-6">Email</th>
              <th className="py-3 px-6">Location</th>
              <th className="py-3 px-6">Joined</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-line text-xs">
            {currentUsers.map((user) => (
              <tr
                key={user.id}
                onClick={() => onRowClick?.(user)}
                className="hover:bg-surface-muted/70 transition-colors cursor-pointer group"
              >
                {/* Name + Avatar */}
                <td className="py-3.5 px-6 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-line shrink-0"
                    />
                    <span className="font-medium text-fg group-hover:text-blue-600 transition-colors">
                      {user.name}
                    </span>
                  </div>
                </td>

                {/* Email */}
                <td className="py-3.5 px-6 whitespace-nowrap text-fg-body font-mono text-[11px]">
                  {user.email}
                </td>

                {/* Location */}
                <td className="py-3.5 px-6 whitespace-nowrap text-fg-body ">
                  {user.location}
                </td>

                {/* Joined Date */}
                <td className="py-3.5 px-6 whitespace-nowrap text-fg-muted font-mono text-[11px]">
                  {user.joined}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 2. Table Footer Toolbar (Rows per page + Pagination info matching user screenshot) */}
      <div className="px-6 py-3.5 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-fg-muted ">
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
              className="appearance-none bg-surface-muted border border-line/80 rounded-lg pl-2 pr-6 py-1 text-xs font-medium text-fg focus:outline-hidden cursor-pointer"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
            <ChevronDown className="w-3 h-3 text-fg-subtle absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Right: Record count & Page Number Buttons */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px]">
            {startIndex + 1} - {endIndex} of {users.length}
          </span>

          <div className="flex items-center gap-1">
            {/* Prev Button */}
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className="p-1 rounded-md hover:bg-canvas-subtle disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handlePageChange(p)}
                className={`w-6 h-6 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  currentPage === p
                    ? 'bg-fg text-canvas shadow-xs'
                    : 'text-fg-body hover:bg-canvas-subtle '
                }`}
              >
                {p}
              </button>
            ))}

            {/* Next Button */}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              className="p-1 rounded-md hover:bg-canvas-subtle disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

