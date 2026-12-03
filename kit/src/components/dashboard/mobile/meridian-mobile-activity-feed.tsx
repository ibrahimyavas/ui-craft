// Ported from MyUILibrary (MeridianMobileActivityFeed) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  SlidersHorizontal,
  ChevronRight,
  Home,
  Search,
  Bell,
  Bookmark,
  User,
} from "@/lib/icons";

export interface MeridianFeedItem {
  id: string;
  title: string;
  category: string;
  timeAgo: string;
}

export interface MeridianMobileActivityFeedProps {
  brandName?: string;
  todayTitle?: string;
  updatesSubtitle?: string;
  userInitials?: string;
  feedItems?: MeridianFeedItem[];
  className?: string;
}

export const DEFAULT_MERIDIAN_FEED: MeridianFeedItem[] = [
  {
    id: 'mf-1',
    title: 'Northwind renewed for 12 months',
    category: 'Deals',
    timeAgo: '8m ago',
  },
  {
    id: 'mf-2',
    title: 'Weekly summary is ready',
    category: 'Reports',
    timeAgo: '40m ago',
  },
  {
    id: 'mf-3',
    title: 'Cedar Labs opened a ticket',
    category: 'Support',
    timeAgo: '1h ago',
  },
  {
    id: 'mf-4',
    title: 'Payout of $4,120 settled',
    category: 'Billing',
    timeAgo: '3h ago',
  },
  {
    id: 'mf-5',
    title: 'Harbor Coffee added two seats',
    category: 'Accounts',
    timeAgo: '5h ago',
  },
  {
    id: 'mf-6',
    title: 'Two invoices moved to overdue',
    category: 'Billing',
    timeAgo: '6h ago',
  },
  {
    id: 'mf-7',
    title: 'Meridian pilot enters week three',
    category: 'Deals',
    timeAgo: '9h ago',
  },
];

export const MeridianMobileActivityFeed: React.FC<MeridianMobileActivityFeedProps> = ({
  brandName = 'Meridian',
  todayTitle = 'Today',
  updatesSubtitle = '4 updates since you last looked',
  userInitials = 'AR',
  feedItems = DEFAULT_MERIDIAN_FEED,
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState<'Home' | 'Search' | 'Activity' | 'Saved' | 'You'>('Home');

  return (
    <div
      className={`w-full max-w-[390px] mx-auto rounded-[38px] bg-[#090A0E] text-slate-200 border border-surface/10 p-5 select-none shadow-2xl space-y-5 text-left relative overflow-hidden flex flex-col justify-between ${className}`}
    >
      {/* ================= TOP HEADER BAR ================= */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pt-1">
          <span className="text-sm font-bold text-white tracking-tight font-sans">
            {brandName}
          </span>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="p-1 text-fg-subtle hover:text-white transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </button>

            <div className="w-6 h-6 rounded-full bg-[#181B26] border border-surface/10 flex items-center justify-center text-[10px] font-bold text-fg-subtle font-mono">
              {userInitials}
            </div>
          </div>
        </div>

        {/* Title Section */}
        <div className="space-y-0.5">
          <h2 className="text-xl font-extrabold text-white tracking-tight font-sans">
            {todayTitle}
          </h2>
          <p className="text-xs text-fg-muted font-sans">
            {updatesSubtitle}
          </p>
        </div>

        {/* Activity Feed List */}
        <div className="divide-y divide-surface/5 space-y-1">
          {feedItems.map((item) => (
            <div
              key={item.id}
              className="py-2.5 flex items-center justify-between group cursor-pointer hover:bg-surface/[0.02] -mx-2 px-2 rounded-xl transition-colors"
            >
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors">
                  {item.title}
                </div>
                <div className="text-[11px] text-fg-muted font-sans">
                  {item.category} · {item.timeAgo}
                </div>
              </div>

              <ChevronRight className="w-4 h-4 text-fg-body group-hover:text-fg-subtle group-hover:translate-x-0.5 transition-all" />
            </div>
          ))}
        </div>
      </div>

      {/* ================= BOTTOM MOBILE DOCK NAVIGATION ================= */}
      <div className="pt-3 border-t border-surface/5 grid grid-cols-5 gap-1 text-center">
        {/* Home */}
        <button
          type="button"
          onClick={() => setActiveTab('Home')}
          className="flex flex-col items-center gap-1 text-[10px] font-medium cursor-pointer"
        >
          <div
            className={`w-10 h-6 rounded-xl flex items-center justify-center transition-colors ${
              activeTab === 'Home' ? 'bg-[#181B26] text-white' : 'text-fg-subtle'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
          </div>
          <span className={activeTab === 'Home' ? 'text-white font-bold' : 'text-fg-muted'}>
            Home
          </span>
        </button>

        {/* Search */}
        <button
          type="button"
          onClick={() => setActiveTab('Search')}
          className="flex flex-col items-center gap-1 text-[10px] font-medium text-fg-muted hover:text-fg-subtle cursor-pointer"
        >
          <div className="w-10 h-6 flex items-center justify-center">
            <Search className="w-3.5 h-3.5" />
          </div>
          <span>Search</span>
        </button>

        {/* Activity */}
        <button
          type="button"
          onClick={() => setActiveTab('Activity')}
          className="flex flex-col items-center gap-1 text-[10px] font-medium text-fg-muted hover:text-fg-subtle cursor-pointer relative"
        >
          <div className="w-10 h-6 flex items-center justify-center relative">
            <Bell className="w-3.5 h-3.5" />
            <span className="absolute -top-1 right-2 w-3.5 h-3.5 rounded-full bg-surface text-fg text-[9px] font-bold flex items-center justify-center font-mono">
              3
            </span>
          </div>
          <span>Activity</span>
        </button>

        {/* Saved */}
        <button
          type="button"
          onClick={() => setActiveTab('Saved')}
          className="flex flex-col items-center gap-1 text-[10px] font-medium text-fg-muted hover:text-fg-subtle cursor-pointer"
        >
          <div className="w-10 h-6 flex items-center justify-center">
            <Bookmark className="w-3.5 h-3.5" />
          </div>
          <span>Saved</span>
        </button>

        {/* You */}
        <button
          type="button"
          onClick={() => setActiveTab('You')}
          className="flex flex-col items-center gap-1 text-[10px] font-medium text-fg-muted hover:text-fg-subtle cursor-pointer"
        >
          <div className="w-10 h-6 flex items-center justify-center">
            <User className="w-3.5 h-3.5" />
          </div>
          <span>You</span>
        </button>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const MobileNotificationFeedCard = MeridianMobileActivityFeed;
export const CompanionActivityFeedView = MeridianMobileActivityFeed;
export const MobileBusinessUpdatesList = MeridianMobileActivityFeed;

