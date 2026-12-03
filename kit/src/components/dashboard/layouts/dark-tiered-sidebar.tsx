// Ported from MyUILibrary (DarkTieredSidebar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  Search,
  ChevronRight,
  LayoutDashboard,
  FileText,
  TrendingUp,
  DollarSign,
  Activity,
  Layers,
  Star,
  Cpu,
  BarChart3,
  Home,
  Users,
  Settings } from "@/lib/icons";

export interface NavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  hasChildren?: boolean;
  children?: string[];
  badge?: string;
}

export interface NavGroup {
  id: string;
  title: string;
  items: NavItem[];
}

export const DEFAULT_SIDEBAR_GROUPS: NavGroup[] = [
  {
    id: 'dashboard-types',
    title: 'Dashboard Types',
    items: [
      { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
      { id: 'executive', label: 'Executive Summary', icon: <FileText className="w-3.5 h-3.5" />, hasChildren: true },
      { id: 'operations', label: 'Operations Dashboard', icon: <Activity className="w-3.5 h-3.5" />, hasChildren: true },
      { id: 'financial', label: 'Financial Dashboard', icon: <DollarSign className="w-3.5 h-3.5" />, hasChildren: true },
    ],
  },
  {
    id: 'report-summaries',
    title: 'Report Summaries',
    items: [
      { id: 'weekly', label: 'Weekly Reports', icon: <FileText className="w-3.5 h-3.5" />, hasChildren: true },
      { id: 'monthly', label: 'Monthly Insights', icon: <Star className="w-3.5 h-3.5 text-amber-400" />, hasChildren: true },
      { id: 'quarterly', label: 'Quarterly Analysis', icon: <BarChart3 className="w-3.5 h-3.5" />, hasChildren: true },
    ],
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence',
    items: [
      { id: 'performance', label: 'Performance Metrics', icon: <TrendingUp className="w-3.5 h-3.5" />, hasChildren: true },
      { id: 'predictive', label: 'Predictive Analytics', icon: <Cpu className="w-3.5 h-3.5" />, hasChildren: true },
    ],
  },
];

export interface DarkTieredSidebarProps {
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

export const DarkTieredSidebar: React.FC<DarkTieredSidebarProps> = ({
  activeId = 'overview',
  onSelect,
  className = '',
}) => {
  const [currentActive, setCurrentActive] = useState(activeId);
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleItemClick = (id: string) => {
    setCurrentActive(id);
    onSelect?.(id);
  };

  return (
    <div
      className={`flex h-[600px] w-full max-w-sm rounded-3xl overflow-hidden bg-[#07090E] border border-slate-800/90 text-white select-none shadow-2xl ${className}`}
    >
      {/* 1. LEFT COMPACT ICON RAIL */}
      <div className="w-14 bg-[#04060A] border-r border-slate-800/80 flex flex-col items-center justify-between py-5 shrink-0">
        <div className="space-y-4 flex flex-col items-center">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
            ⌘
          </div>

          <div className="space-y-2 pt-2">
            <button className="p-2.5 rounded-xl bg-inverse/80 text-white shadow-xs">
              <Home className="w-4 h-4" />
            </button>
            <button className="p-2.5 rounded-xl text-fg-muted hover:text-fg-subtle hover:bg-inverse transition-colors">
              <Layers className="w-4 h-4" />
            </button>
            <button className="p-2.5 rounded-xl text-fg-muted hover:text-fg-subtle hover:bg-inverse transition-colors">
              <Users className="w-4 h-4" />
            </button>
            <button className="p-2.5 rounded-xl text-fg-muted hover:text-fg-subtle hover:bg-inverse transition-colors">
              <Activity className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-2 flex flex-col items-center">
          <button className="p-2.5 rounded-xl text-fg-muted hover:text-fg-subtle hover:bg-inverse transition-colors">
            <Settings className="w-4 h-4" />
          </button>
          <div className="w-7 h-7 rounded-full bg-inverse border border-slate-700 flex items-center justify-center text-[10px] font-bold text-fg-subtle">
            JD
          </div>
        </div>
      </div>

      {/* 2. MAIN TIERED NAVIGATION BODY */}
      <div className="flex-1 flex flex-col p-4 space-y-4 overflow-y-auto">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-fg-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="w-full text-xs pl-8 pr-3 py-2 rounded-xl bg-[#0F131D] border border-slate-800/80 text-white placeholder:text-fg-muted focus:outline-none focus:ring-1 focus:ring-blue-500/50"
          />
        </div>

        {/* Category Groups */}
        <div className="space-y-5 flex-1">
          {DEFAULT_SIDEBAR_GROUPS.map((group) => {
            const filteredItems = group.items.filter((item) =>
              item.label.toLowerCase().includes(searchQuery.toLowerCase())
            );

            if (filteredItems.length === 0) return null;

            return (
              <div key={group.id} className="space-y-1">
                <span className="text-[10px] font-bold text-fg-muted uppercase tracking-wider px-2 block">
                  {group.title}
                </span>

                <div className="space-y-0.5">
                  {filteredItems.map((item) => {
                    const isActive = currentActive === item.id;
                    const isExpanded = !!expandedItems[item.id];

                    return (
                      <div key={item.id} className="space-y-1">
                        <button
                          type="button"
                          onClick={() => handleItemClick(item.id)}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs transition-all ${
                            isActive
                              ? 'bg-inverse/90 text-white font-bold border border-slate-700/80 shadow-xs'
                              : 'text-fg-subtle hover:text-slate-200 hover:bg-inverse/60 font-medium'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {item.icon && <span className="text-fg-subtle shrink-0">{item.icon}</span>}
                            <span className="truncate">{item.label}</span>
                          </div>

                          {item.hasChildren && (
                            <span
                              onClick={(e) => toggleExpand(item.id, e)}
                              className="p-1 text-fg-muted hover:text-fg-subtle transition-transform"
                            >
                              <ChevronRight
                                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                  isExpanded ? 'rotate-90 text-white' : ''
                                }`}
                              />
                            </span>
                          )}
                        </button>

                        {/* Nested Sub-items if expanded */}
                        {isExpanded && (
                          <div className="pl-6 pr-2 py-1 space-y-1 border-l border-slate-800 ml-3 animate-slide-up">
                            <span className="text-[11px] text-fg-muted hover:text-fg-subtle block py-0.5 cursor-pointer">
                              • Real-time Stream
                            </span>
                            <span className="text-[11px] text-fg-muted hover:text-fg-subtle block py-0.5 cursor-pointer">
                              • Historical Breakdown
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

