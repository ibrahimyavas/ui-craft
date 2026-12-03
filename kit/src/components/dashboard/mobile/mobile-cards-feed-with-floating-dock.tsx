// Ported from MyUILibrary (MobileCardsFeedWithFloatingDock) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  ArrowUpRight,
  Home,
  Inbox,
  Calendar,
  BarChart3,
  Search,
} from "@/lib/icons";

export interface MobileFeedCardItem {
  id: string;
  title: string;
  body: string;
  category: string;
  timeAgo: string;
}

export interface MobileCardsFeedWithFloatingDockProps {
  screenTitle?: string;
  userInitials?: string;
  cards?: MobileFeedCardItem[];
  className?: string;
  onCardClick?: (card: MobileFeedCardItem) => void;
}

export const DEFAULT_MOBILE_FEED_CARDS: MobileFeedCardItem[] = [
  {
    id: 'mfc-1',
    title: 'Alder Group signed the pilot',
    body: 'Two regions go live on Monday. Provisioning is already queued.',
    category: 'Deals',
    timeAgo: '14m ago',
  },
  {
    id: 'mfc-2',
    title: 'Latency back under target',
    body: 'The eu-west read replica caught up after the reindex finished.',
    category: 'Platform',
    timeAgo: '1h ago',
  },
  {
    id: 'mfc-3',
    title: 'Weekly digest is ready',
    body: 'Retention held at 94% and three accounts moved into expansion.',
    category: 'Reports',
    timeAgo: '3h ago',
  },
  {
    id: 'mfc-4',
    title: 'Harbor Coffee replied',
    body: 'They want the invoice split across two cost centres from July.',
    category: 'Support',
    timeAgo: '4h ago',
  },
  {
    id: 'mfc-5',
    title: 'Two seats added to Meridian',
    body: 'Onboarding session booked with design operations team.',
    category: 'Accounts',
    timeAgo: '6h ago',
  },
];

export const MobileCardsFeedWithFloatingDock: React.FC<MobileCardsFeedWithFloatingDockProps> = ({
  screenTitle = 'Home',
  userInitials = 'AR',
  cards = DEFAULT_MOBILE_FEED_CARDS,
  className = '',
  onCardClick,
}) => {
  const [activeDockTab, setActiveDockTab] = useState<'home' | 'inbox' | 'calendar' | 'analytics' | 'search'>('home');

  return (
    <div
      className={`w-full max-w-[390px] mx-auto min-h-[640px] rounded-[38px] bg-[#090A0E] text-slate-200 border border-surface/10 p-5 select-none shadow-2xl space-y-4 text-left relative flex flex-col justify-between overflow-hidden ${className}`}
    >
      <div className="space-y-4">
        {/* ================= TOP HEADER ================= */}
        <div className="flex items-center justify-between pt-1">
          <h1 className="text-base font-bold text-white tracking-tight font-sans">
            {screenTitle}
          </h1>

          <div className="w-7 h-7 rounded-full bg-[#181B26] border border-surface/10 flex items-center justify-center text-[10px] font-bold text-fg-subtle font-mono shadow-xs">
            {userInitials}
          </div>
        </div>

        {/* ================= CARDS FEED LIST ================= */}
        <div className="space-y-3 pb-16">
          {cards.map((card) => (
            <div
              key={card.id}
              onClick={() => onCardClick?.(card)}
              className="p-4 rounded-2xl bg-[#12141C] border border-surface/5 hover:border-surface/15 transition-all space-y-2 group cursor-pointer shadow-md"
            >
              {/* Title & Arrow */}
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-xs font-bold text-slate-100 group-hover:text-white transition-colors tracking-tight leading-snug">
                  {card.title}
                </h3>
                <ArrowUpRight className="w-3.5 h-3.5 text-fg-muted group-hover:text-fg-subtle group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </div>

              {/* Body Text */}
              <p className="text-[11px] text-fg-subtle font-sans leading-relaxed">
                {card.body}
              </p>

              {/* Meta Footer */}
              <div className="text-[10px] text-fg-muted font-sans pt-0.5">
                {card.category} · {card.timeAgo}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= FLOATING DOCK NAVIGATION PILL ================= */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20">
        <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-[#161822] border border-surface/10 shadow-2xl backdrop-blur-md">
          {/* Home Button (Elevated Circle) */}
          <button
            type="button"
            onClick={() => setActiveDockTab('home')}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-md ${
              activeDockTab === 'home'
                ? 'bg-surface text-fg scale-105'
                : 'text-fg-subtle hover:text-white hover:bg-surface/5'
            }`}
          >
            <Home className="w-4 h-4" />
          </button>

          {/* Inbox Button */}
          <button
            type="button"
            onClick={() => setActiveDockTab('inbox')}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              activeDockTab === 'inbox'
                ? 'bg-surface text-fg'
                : 'text-fg-subtle hover:text-white hover:bg-surface/5'
            }`}
          >
            <Inbox className="w-4 h-4" />
          </button>

          {/* Calendar Button */}
          <button
            type="button"
            onClick={() => setActiveDockTab('calendar')}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              activeDockTab === 'calendar'
                ? 'bg-surface text-fg'
                : 'text-fg-subtle hover:text-white hover:bg-surface/5'
            }`}
          >
            <Calendar className="w-4 h-4" />
          </button>

          {/* Analytics / Chart Button */}
          <button
            type="button"
            onClick={() => setActiveDockTab('analytics')}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              activeDockTab === 'analytics'
                ? 'bg-surface text-fg'
                : 'text-fg-subtle hover:text-white hover:bg-surface/5'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
          </button>

          {/* Subtle Divider */}
          <div className="w-px h-4 bg-surface/10 my-auto" />

          {/* Search Button */}
          <button
            type="button"
            onClick={() => setActiveDockTab('search')}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              activeDockTab === 'search'
                ? 'bg-surface text-fg'
                : 'text-fg-subtle hover:text-white hover:bg-surface/5'
            }`}
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const HomeUpdatesCardsFeed = MobileCardsFeedWithFloatingDock;
export const MobileFloatingDockFeed = MobileCardsFeedWithFloatingDock;
export const CompanionCardsView = MobileCardsFeedWithFloatingDock;

