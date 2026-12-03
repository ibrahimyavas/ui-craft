// Ported from MyUILibrary (CleanSidebarLayout) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Home, Inbox, Calendar, Search, Settings } from "@/lib/icons";

export interface CleanSidebarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export interface CleanSidebarLayoutProps {
  appTitle?: string;
  initialActiveId?: string;
  onItemSelect?: (id: string) => void;
  className?: string;
}

export const DEFAULT_SIDEBAR_ITEMS: CleanSidebarItem[] = [
  { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
  { id: 'inbox', label: 'Inbox', icon: <Inbox className="w-4 h-4" />, badge: 3 },
  { id: 'calendar', label: 'Calendar', icon: <Calendar className="w-4 h-4" /> },
  { id: 'search', label: 'Search', icon: <Search className="w-4 h-4" /> },
  { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
];

export const CleanSidebarLayout: React.FC<CleanSidebarLayoutProps> = ({
  appTitle = 'Application',
  initialActiveId = 'home',
  onItemSelect,
  className = '',
}) => {
  const [activeId, setActiveId] = useState(initialActiveId);

  const handleSelect = (id: string) => {
    setActiveId(id);
    onItemSelect?.(id);
  };

  return (
    <div
      className={`w-full max-w-2xl mx-auto min-h-[460px] bg-surface rounded-3xl border border-line/80 shadow-xl overflow-hidden flex select-none ${className}`}
    >
      {/* 1. Left Minimalist Sidebar */}
      <aside className="w-44 sm:w-52 border-r border-line p-5 flex flex-col shrink-0">
        {/* Title: "Application" */}
        <span className="text-xs font-medium text-fg-subtle mb-6 px-2 block">
          {appTitle}
        </span>

        {/* Navigation List */}
        <nav className="space-y-1">
          {DEFAULT_SIDEBAR_ITEMS.map((item) => {
            const isActive = activeId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-canvas-subtle text-fg font-semibold'
                    : 'text-fg-body hover:bg-surface-muted hover:text-fg'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-fg ' : 'text-fg-muted '}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-600 text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* 2. Main Content Area */}
      <main className="flex-1 p-8 sm:p-10 flex flex-col">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-fg mb-2">
          {activeId === 'home' && 'Main Content'}
          {activeId === 'inbox' && 'Inbox Messages'}
          {activeId === 'calendar' && 'Calendar Schedules'}
          {activeId === 'search' && 'Search Explorer'}
          {activeId === 'settings' && 'System Settings'}
        </h2>

        <p className="text-xs sm:text-sm text-fg-muted leading-relaxed max-w-md">
          {activeId === 'home' && 'This is the main content area of the page.'}
          {activeId === 'inbox' && 'You have 3 unread messages from your team.'}
          {activeId === 'calendar' && 'No upcoming meetings scheduled for today.'}
          {activeId === 'search' && 'Type any keyword to search modules and messages.'}
          {activeId === 'settings' && 'Manage your account preferences, themes, and notifications.'}
        </p>
      </main>
    </div>
  );
};

