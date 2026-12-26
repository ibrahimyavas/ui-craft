// Ported from MyUILibrary (MeridianWorkspaceSidebar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  LayoutGrid,
  Inbox,
  CheckSquare,
  Workflow,
  FolderKanban,
  Gauge,
  BarChart2,
  Activity,
  Users,
  CreditCard,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
} from "@/lib/icons";

export interface NavItemConfig {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: number | string;
  href?: string;
}

export interface NavSectionConfig {
  id: string;
  title: string;
  items: NavItemConfig[];
}

export interface MeridianWorkspaceSidebarProps {
  workspaceName?: string;
  workspaceSubtitle?: string;
  workspaceLogoChar?: string;
  userName?: string;
  userRole?: string;
  userInitials?: string;
  userAvatarUrl?: string;
  activeItemId?: string;
  defaultCollapsed?: boolean;
  onItemSelect?: (itemId: string) => void;
  onCollapseToggle?: (collapsed: boolean) => void;
  className?: string;
}

export const DEFAULT_NAV_SECTIONS: NavSectionConfig[] = [
  {
    id: 'workspace',
    title: 'WORKSPACE',
    items: [
      { id: 'command-center', label: 'Command center', icon: LayoutGrid, badge: 8 },
      { id: 'inbox', label: 'Inbox', icon: Inbox, badge: 12 },
      { id: 'approvals', label: 'Approvals', icon: CheckSquare, badge: 5 },
      { id: 'automations', label: 'Automations', icon: Workflow },
      { id: 'projects', label: 'Projects', icon: FolderKanban },
    ],
  },
  {
    id: 'insights',
    title: 'INSIGHTS',
    items: [
      { id: 'performance', label: 'Performance', icon: Gauge },
      { id: 'usage', label: 'Usage', icon: BarChart2 },
      { id: 'activity-log', label: 'Activity log', icon: Activity },
    ],
  },
  {
    id: 'account',
    title: 'ACCOUNT',
    items: [
      { id: 'members', label: 'Members', icon: Users },
      { id: 'billing', label: 'Billing', icon: CreditCard },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
  },
];

export const MeridianWorkspaceSidebar: React.FC<MeridianWorkspaceSidebarProps> = ({
  workspaceName = 'Meridian',
  workspaceSubtitle = 'Operations',
  workspaceLogoChar = 'M',
  userName = 'Iris Renner',
  userRole = 'Operations lead',
  userInitials = 'IR',
  userAvatarUrl,
  activeItemId = 'command-center',
  defaultCollapsed = false,
  onItemSelect,
  onCollapseToggle,
  className = '',
}) => {
  const [activeItem, setActiveItem] = useState(activeItemId);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  const handleSelect = (id: string) => {
    setActiveItem(id);
    onItemSelect?.(id);
  };

  const handleToggleCollapse = () => {
    const next = !collapsed;
    setCollapsed(next);
    onCollapseToggle?.(next);
  };

  return (
    <aside
      className={`relative flex flex-col justify-between h-[680px] bg-[#0C0D12] text-fg-subtle select-none border-r border-surface/5 transition-all duration-300 ease-in-out ${
        collapsed ? 'w-18' : 'w-64'
      } ${className}`}
    >
      {/* ================= TOP WORKSPACE BRAND ================= */}
      <div className="p-4 border-b border-surface/5">
        <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : 'justify-start'}`}>
          {/* Logo square */}
          <div className="w-8 h-8 rounded-xl bg-surface text-fg font-black text-sm flex items-center justify-center shadow-md shadow-white/10 shrink-0">
            {workspaceLogoChar}
          </div>

          {/* Workspace info (hidden when collapsed) */}
          {!collapsed && (
            <div className="flex flex-col text-left overflow-hidden leading-tight">
              <span className="text-sm font-bold text-white tracking-tight truncate">
                {workspaceName}
              </span>
              <span className="text-xs text-fg-subtle font-medium truncate">
                {workspaceSubtitle}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ================= SCROLLABLE NAVIGATION SECTIONS ================= */}
      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-5 text-left custom-scrollbar">
        {DEFAULT_NAV_SECTIONS.map((section) => (
          <div key={section.id} className="space-y-1">
            {/* Section title (hidden when collapsed) */}
            {!collapsed && (
              <div className="px-2.5 py-1 text-[10px] font-mono font-bold tracking-wider text-fg-muted uppercase">
                {section.title}
              </div>
            )}

            {/* Nav items */}
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer group ${
                    collapsed ? 'justify-center' : 'justify-between'
                  } ${
                    isActive
                      ? 'bg-surface/[0.08] text-white font-semibold shadow-xs'
                      : 'text-fg-subtle hover:text-white hover:bg-surface/[0.04]'
                  }`}
                >
                  {/* Left icon and label */}
                  <div className="flex items-center gap-2.5 truncate">
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive ? 'text-white' : 'text-fg-subtle group-hover:text-slate-200'
                      }`}
                    />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </div>

                  {/* Right badge count (hidden when collapsed) */}
                  {!collapsed && item.badge !== undefined && (
                    <span
                      className={`text-[11px] font-mono transition-colors ${
                        isActive ? 'text-fg-subtle font-semibold' : 'text-fg-muted'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* ================= BOTTOM FOOTER (COLLAPSE & PROFILE) ================= */}
      <div className="p-2 border-t border-surface/5 space-y-1">
        {/* Collapse sidebar button */}
        <button
          type="button"
          onClick={handleToggleCollapse}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-medium text-fg-subtle hover:text-white hover:bg-surface/[0.04] transition-colors cursor-pointer ${
            collapsed ? 'justify-center' : 'justify-start'
          }`}
        >
          {collapsed ? (
            <PanelLeftOpen className="w-4 h-4 shrink-0 text-fg-subtle" />
          ) : (
            <PanelLeftClose className="w-4 h-4 shrink-0 text-fg-subtle" />
          )}
          {!collapsed && <span>Collapse sidebar</span>}
        </button>

        {/* User profile item */}
        <div
          className={`w-full flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-surface/[0.04] transition-colors cursor-pointer ${
            collapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          <div className="flex items-center gap-2.5 truncate">
            {/* Avatar */}
            {userAvatarUrl ? (
              <img
                src={userAvatarUrl}
                alt={userName}
                className="w-7 h-7 rounded-full object-cover shrink-0 border border-surface/10"
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-[#1F222C] border border-surface/10 text-slate-200 font-mono font-bold text-[10px] flex items-center justify-center shrink-0">
                {userInitials}
              </div>
            )}

            {/* User name & role (hidden when collapsed) */}
            {!collapsed && (
              <div className="flex flex-col text-left overflow-hidden leading-tight">
                <span className="text-xs font-semibold text-white truncate">
                  {userName}
                </span>
                <span className="text-[10px] text-fg-subtle truncate">
                  {userRole}
                </span>
              </div>
            )}
          </div>

          {/* Chevron down (hidden when collapsed) */}
          {!collapsed && (
            <ChevronDown className="w-3.5 h-3.5 text-fg-muted shrink-0" />
          )}
        </div>
      </div>
    </aside>
  );
};

// Convenient Export Aliases
export const WorkspaceAppSidebar = MeridianWorkspaceSidebar;
export const EnterpriseOperationsSidebar = MeridianWorkspaceSidebar;
export const DarkCollapsibleSidebar = MeridianWorkspaceSidebar;

