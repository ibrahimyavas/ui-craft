// Ported from MyUILibrary (BadgePillTabBar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { User, Bell } from "@/lib/icons";

export interface BadgePillTabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badgeCount?: number;
  content?: string;
}

export interface BadgePillTabBarProps {
  tabs?: BadgePillTabItem[];
  defaultActiveId?: string;
  onTabChange?: (tabId: string) => void;
  className?: string;
}

export const DEFAULT_BADGE_TABS: BadgePillTabItem[] = [
  {
    id: 'profile',
    label: 'Profile',
    icon: <User className="w-4 h-4" />,
    content: 'Content for Profile',
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: <Bell className="w-4 h-4" />,
    badgeCount: 5,
    content: 'Content for Notifications (5 unread alerts)',
  },
];

export const BadgePillTabBar: React.FC<BadgePillTabBarProps> = ({
  tabs = DEFAULT_BADGE_TABS,
  defaultActiveId = 'profile',
  onTabChange,
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState<string>(defaultActiveId);

  const handleSelect = (id: string) => {
    setActiveTab(id);
    onTabChange?.(id);
  };

  const activeTabData = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <div className={`w-full max-w-md mx-auto select-none py-6 ${className}`}>
      {/* 1. Pill Tab Capsule Container */}
      <div className="inline-flex items-center gap-1.5 p-1.5 bg-canvas-subtle rounded-2xl border border-line/60 ">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelect(tab.id)}
              className={`relative flex items-center gap-2.5 px-6 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-surface text-fg shadow-xs'
                  : 'text-fg-body hover:text-fg '
              }`}
            >
              {/* Icon */}
              <span className={isActive ? 'text-fg ' : 'text-fg-muted'}>
                {tab.icon}
              </span>

              {/* Label */}
              <span>{tab.label}</span>

              {/* Red Badge Indicator (Görseldeki Kırmızı 5 Balonu) */}
              {tab.badgeCount !== undefined && tab.badgeCount > 0 && (
                <span className="ml-1 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  {tab.badgeCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 2. Content below tab (Görseldeki "Content for Profile") */}
      <div className="mt-6 text-left px-2">
        <p className="text-xs sm:text-sm text-fg-muted font-sans">
          {activeTabData.content}
        </p>
      </div>
    </div>
  );
};

