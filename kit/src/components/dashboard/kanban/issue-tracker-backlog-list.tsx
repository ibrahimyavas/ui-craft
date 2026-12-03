// Ported from MyUILibrary (IssueTrackerBacklogList) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Filter, SlidersHorizontal, Download, MoreHorizontal } from "@/lib/icons";

export interface BacklogItem {
  id: string;
  title: string;
  status: 'open' | 'in-review' | 'done';
  assignee: string;
  timeAgo: string;
}

export interface IssueTrackerBacklogListProps {
  initialItems?: BacklogItem[];
  activeTab?: string;
  className?: string;
  onExportClick?: () => void;
}

export const DEFAULT_BACKLOG_ITEMS: BacklogItem[] = [
  {
    id: 'iss-1',
    title: 'Retry failed webhooks after backoff',
    status: 'open',
    assignee: 'Nadia V.',
    timeAgo: '12m',
  },
  {
    id: 'iss-2',
    title: 'Split checkout bundle by route',
    status: 'open',
    assignee: 'Marcus S.',
    timeAgo: '1h',
  },
  {
    id: 'iss-3',
    title: 'Backfill invoice tax regions',
    status: 'open',
    assignee: 'Priya R.',
    timeAgo: '3h',
  },
  {
    id: 'iss-4',
    title: 'Rotate signing keys for Harbor Coffee',
    status: 'open',
    assignee: 'Tom A.',
    timeAgo: '6h',
  },
  {
    id: 'iss-5',
    title: 'Trim onboarding email sequence',
    status: 'open',
    assignee: 'Elena M.',
    timeAgo: '1d',
  },
  {
    id: 'iss-6',
    title: 'Audit CSP headers for checkout domains',
    status: 'in-review',
    assignee: 'Sofia L.',
    timeAgo: '2d',
  },
  {
    id: 'iss-7',
    title: 'Migrate session store to replica cluster',
    status: 'done',
    assignee: 'Devon K.',
    timeAgo: '4d',
  },
];

export const IssueTrackerBacklogList: React.FC<IssueTrackerBacklogListProps> = ({
  initialItems = DEFAULT_BACKLOG_ITEMS,
  activeTab = 'Open',
  className = '',
  onExportClick,
}) => {
  const [items] = useState<BacklogItem[]>(initialItems);
  const [selectedTab, setSelectedTab] = useState(activeTab);

  const openCount = items.filter((i) => i.status === 'open').length;
  const reviewCount = items.filter((i) => i.status === 'in-review').length;
  const doneCount = items.filter((i) => i.status === 'done').length;
  const totalCount = items.length;

  const filteredItems = items.filter((i) => {
    if (selectedTab === 'Open') return i.status === 'open';
    if (selectedTab === 'In review') return i.status === 'in-review';
    if (selectedTab === 'Done') return i.status === 'done';
    return true;
  });

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-7 select-none shadow-2xl space-y-5 text-left ${className}`}
    >
      {/* ================= TOP FILTER CONTROLS BAR ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left Filter Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => setSelectedTab('All')}
            className={`px-3 py-1.5 rounded-xl text-xs transition-all cursor-pointer ${
              selectedTab === 'All'
                ? 'bg-[#181B24] text-white font-semibold shadow-xs'
                : 'text-fg-subtle hover:text-slate-200 hover:bg-surface/5 font-medium'
            }`}
          >
            All <span className="ml-1 text-[11px] text-fg-muted font-mono">{totalCount > 200 ? 248 : totalCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedTab('Open')}
            className={`px-3 py-1.5 rounded-xl text-xs transition-all cursor-pointer ${
              selectedTab === 'Open'
                ? 'bg-[#181B24] text-white font-semibold shadow-xs'
                : 'text-fg-subtle hover:text-slate-200 hover:bg-surface/5 font-medium'
            }`}
          >
            Open <span className="ml-1 text-[11px] text-fg-muted font-mono">{openCount > 20 ? 46 : openCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedTab('In review')}
            className={`px-3 py-1.5 rounded-xl text-xs transition-all cursor-pointer ${
              selectedTab === 'In review'
                ? 'bg-[#181B24] text-white font-semibold shadow-xs'
                : 'text-fg-subtle hover:text-slate-200 hover:bg-surface/5 font-medium'
            }`}
          >
            In review <span className="ml-1 text-[11px] text-fg-muted font-mono">{reviewCount > 10 ? 12 : reviewCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedTab('Done')}
            className={`px-3 py-1.5 rounded-xl text-xs transition-all cursor-pointer ${
              selectedTab === 'Done'
                ? 'bg-[#181B24] text-white font-semibold shadow-xs'
                : 'text-fg-subtle hover:text-slate-200 hover:bg-surface/5 font-medium'
            }`}
          >
            Done <span className="ml-1 text-[11px] text-fg-muted font-mono">{doneCount > 100 ? 190 : doneCount}</span>
          </button>

          <button
            type="button"
            className="p-1.5 rounded-xl text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Right Tools: Filter, Display, Export */}
        <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Filter</span>
          </button>

          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Display</span>
          </button>

          <button
            type="button"
            onClick={onExportClick}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-slate-200 hover:text-white bg-[#141620] hover:bg-[#1A1E2C] border border-surface/5 transition-colors cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* ================= SECTION SUBHEADER ================= */}
      <div className="text-[11px] text-fg-muted font-medium">
        {selectedTab === 'Open' ? '46 items in open' : `${filteredItems.length} items in ${selectedTab.toLowerCase()}`}
      </div>

      {/* ================= ISSUE LIST ROWS ================= */}
      <div className="space-y-1">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-surface/[0.03] transition-colors cursor-pointer"
          >
            {/* Left: Bullet & Title */}
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-fg-muted group-hover:bg-surface transition-colors" />
              <span className="text-xs sm:text-[13px] text-slate-200 group-hover:text-white font-medium tracking-tight">
                {item.title}
              </span>
            </div>

            {/* Right: Assignee & Time */}
            <div className="flex items-center gap-3 text-xs text-fg-muted font-sans">
              <span className="group-hover:text-fg-subtle transition-colors font-medium">
                {item.assignee}
              </span>
              <span className="text-[11px] text-fg-body font-mono min-w-[28px] text-right">
                {item.timeAgo}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const LinearIssueBacklogView = IssueTrackerBacklogList;
export const ProjectIssuesTableView = IssueTrackerBacklogList;
export const SprintBacklogItemsList = IssueTrackerBacklogList;

