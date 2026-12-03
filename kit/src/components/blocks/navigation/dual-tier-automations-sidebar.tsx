// Ported from MyUILibrary (DualTierAutomationsSidebar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  Link2,
  Folder,
  Users,
  BarChart3,
  FileText,
  LayoutGrid,
  Shield,
  Settings,
  Search,
  Plus,
} from "@/lib/icons";

export interface DockIconItem {
  id: string;
  icon: React.ElementType;
  label: string;
}

export interface SubNavSection {
  title: string;
  items: { id: string; label: string }[];
}

export interface DualTierAutomationsSidebarProps {
  appName?: string;
  logoChar?: string;
  moduleTitle?: string;
  activeSubItem?: string;
  userName?: string;
  userRole?: string;
  userInitials?: string;
  onSubItemClick?: (id: string) => void;
  onNewAutomation?: () => void;
  className?: string;
}

export const DOCK_ICONS: DockIconItem[] = [
  { id: 'integrations', icon: Link2, label: 'Integrations' },
  { id: 'projects', icon: Folder, label: 'Projects' },
  { id: 'team', icon: Users, label: 'Team' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  { id: 'documents', icon: FileText, label: 'Documents' },
  { id: 'modules', icon: LayoutGrid, label: 'Modules' },
  { id: 'security', icon: Shield, label: 'Security' },
];

export const SUB_NAV_SECTIONS: SubNavSection[] = [
  {
    title: 'BUILD',
    items: [
      { id: 'agent-runs', label: 'Agent runs' },
      { id: 'playbooks', label: 'Playbooks' },
      { id: 'schedules', label: 'Schedules' },
      { id: 'triggers', label: 'Triggers' },
    ],
  },
  {
    title: 'REVIEW',
    items: [
      { id: 'approvals', label: 'Approvals' },
      { id: 'run-history', label: 'Run history' },
      { id: 'failures', label: 'Failures' },
    ],
  },
  {
    title: 'CONFIGURE',
    items: [
      { id: 'variables', label: 'Variables' },
      { id: 'webhooks', label: 'Webhooks' },
      { id: 'retries', label: 'Retries' },
    ],
  },
];

export const DualTierAutomationsSidebar: React.FC<DualTierAutomationsSidebarProps> = ({
  appName: _appName = 'Orbit',
  logoChar = 'O',
  moduleTitle = 'Automations',
  activeSubItem = 'agent-runs',
  userName = 'Ruben Cole',
  userRole = 'Automation lead',
  userInitials = 'RC',
  onSubItemClick,
  onNewAutomation,
  className = '',
}) => {
  const [activeDock, setActiveDock] = useState('integrations');
  const [selectedItem, setSelectedItem] = useState(activeSubItem);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubClick = (id: string) => {
    setSelectedItem(id);
    onSubItemClick?.(id);
  };

  return (
    <aside
      className={`flex h-[680px] bg-[#0E0F12] text-fg-subtle border-r border-surface/5 select-none rounded-3xl overflow-hidden shadow-2xl ${className}`}
    >
      {/* ================= LEFT SLIM ICON DOCK ================= */}
      <div className="w-16 bg-[#090A0C] border-r border-surface/5 flex flex-col justify-between items-center py-4 px-2">
        {/* Top App Logo */}
        <div className="w-9 h-9 rounded-2xl bg-surface text-fg font-black text-sm flex items-center justify-center shadow-lg shadow-white/10 shrink-0">
          {logoChar}
        </div>

        {/* Middle Stack of Icons */}
        <div className="flex flex-col items-center gap-4 my-auto">
          {DOCK_ICONS.map((d) => {
            const Icon = d.icon;
            const isDockActive = activeDock === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveDock(d.id)}
                title={d.label}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                  isDockActive
                    ? 'bg-surface/10 text-white shadow-xs'
                    : 'text-fg-subtle hover:text-white hover:bg-surface/5'
                }`}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>

        {/* Bottom Settings Icon */}
        <button
          type="button"
          className="w-9 h-9 rounded-xl flex items-center justify-center text-fg-muted hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
          title="Settings"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* ================= RIGHT SUB-NAV DRAWER ================= */}
      <div className="w-60 flex flex-col justify-between py-4 px-3.5 text-left">
        <div className="space-y-4">
          {/* Header Row: Title & Plus Action */}
          <div className="flex items-center justify-between pt-1">
            <h3 className="text-sm font-bold text-white tracking-tight">
              {moduleTitle}
            </h3>
            <button
              type="button"
              onClick={onNewAutomation}
              className="w-6 h-6 rounded-lg bg-[#191B22] hover:bg-[#222530] text-fg-subtle hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              title="Add automation"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Search Input Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-fg-muted absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search automations"
              className="w-full bg-[#14151B] text-slate-200 placeholder-fg-subtle text-xs rounded-xl pl-8 pr-3 py-1.5 border border-surface/5 focus:outline-none focus:border-surface/20 transition-colors"
            />
          </div>

          {/* Sub Navigation Sections */}
          <div className="space-y-4 pt-1 overflow-y-auto max-h-[460px] custom-scrollbar">
            {SUB_NAV_SECTIONS.map((sec) => {
              const filteredItems = sec.items.filter((item) =>
                item.label.toLowerCase().includes(searchQuery.toLowerCase())
              );
              if (filteredItems.length === 0) return null;

              return (
                <div key={sec.title} className="space-y-1">
                  {/* Category Section Label */}
                  <span className="text-[10px] font-mono font-bold tracking-wider text-fg-muted uppercase px-2.5">
                    {sec.title}
                  </span>

                  {/* Nav Item List */}
                  <div className="space-y-0.5 pt-1">
                    {filteredItems.map((item) => {
                      const isSelected = selectedItem === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSubClick(item.id)}
                          className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs transition-all duration-150 cursor-pointer ${
                            isSelected
                              ? 'bg-surface/[0.08] text-white font-semibold'
                              : 'text-fg-subtle hover:text-slate-200 hover:bg-surface/[0.04]'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= BOTTOM USER FOOTER ================= */}
        <div className="pt-3 border-t border-surface/5 flex items-center gap-2.5 px-1 cursor-pointer group">
          {/* Avatar Monogram */}
          <div className="w-7 h-7 rounded-full bg-[#1C1E26] border border-surface/10 text-slate-200 font-mono font-bold text-[10px] flex items-center justify-center shrink-0">
            {userInitials}
          </div>

          {/* User Name and Role */}
          <div className="flex flex-col leading-tight overflow-hidden">
            <span className="text-xs font-semibold text-white truncate group-hover:text-blue-200 transition-colors">
              {userName}
            </span>
            <span className="text-[10px] text-fg-subtle truncate">
              {userRole}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};

// Convenient Export Aliases
export const AutomationsDockSidebar = DualTierAutomationsSidebar;
export const TwoTierAppSidebar = DualTierAutomationsSidebar;
export const IconRailSubNavSidebar = DualTierAutomationsSidebar;

