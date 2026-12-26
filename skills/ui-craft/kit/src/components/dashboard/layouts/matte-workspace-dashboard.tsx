// Ported from MyUILibrary (MatteWorkspaceDashboard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  LayoutGrid,
  Search,
  Inbox,
  TrendingUp,
  FolderKanban,
  Calendar,
  Users,
  Globe,
  CreditCard,
  Key,
  Webhook,
  Settings,
  LogOut,
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeft } from "@/lib/icons";

export interface WorkspaceNavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
  hasSubmenu?: boolean;
}

export interface MatteWorkspaceDashboardProps {
  initialNav?: string;
  workspaceName?: string;
  planName?: string;
  className?: string;
}

export const MatteWorkspaceDashboard: React.FC<MatteWorkspaceDashboardProps> = ({
  initialNav = 'home',
  workspaceName = 'Acme Corp',
  planName = 'Pro Plan',
  className = '',
}) => {
  const [activeNav, setActiveNav] = useState(initialNav);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const primaryNav: WorkspaceNavItem[] = [
    { id: 'search', label: 'Search', icon: Search },
    { id: 'home', label: 'Home', icon: LayoutGrid },
    { id: 'inbox', label: 'Inbox', icon: Inbox, badge: 12 },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  ];

  const workspaceNav: WorkspaceNavItem[] = [
    { id: 'projects', label: 'Projects', icon: FolderKanban, hasSubmenu: true },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'team', label: 'Team', icon: Users, hasSubmenu: true },
    { id: 'customers', label: 'Customers', icon: Globe, hasSubmenu: true },
    { id: 'finance', label: 'Finance', icon: CreditCard },
  ];

  const developerNav: WorkspaceNavItem[] = [
    { id: 'api-keys', label: 'API Keys', icon: Key },
    { id: 'webhooks', label: 'Webhooks', icon: Webhook },
  ];

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl overflow-hidden bg-[#121214] text-slate-200 border border-neutral-800/80 shadow-2xl font-sans select-none flex flex-col md:flex-row min-h-[580px] ${className}`}
    >
      {/* 1. LEFT SIDEBAR matching user screenshot */}
      <aside
        className={`${
          sidebarCollapsed ? 'w-16' : 'w-full md:w-64'
        } bg-[#18181B] border-r border-neutral-800/80 p-4 flex flex-col justify-between shrink-0 transition-all duration-200`}
      >
        <div className="space-y-6">
          {/* Workspace Switcher Header */}
          <div className="flex items-center justify-between p-2 rounded-xl hover:bg-surface/5 transition-colors cursor-pointer group">
            <div className="flex items-center gap-3 min-w-0">
              {/* Square Brand Icon 'A' */}
              <div className="w-8 h-8 rounded-lg bg-surface text-fg font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                A
              </div>
              {!sidebarCollapsed && (
                <div className="flex flex-col min-w-0 text-left">
                  <span className="text-xs font-bold text-white tracking-tight truncate">
                    {workspaceName}
                  </span>
                  <span className="text-[10px] text-fg-subtle truncate font-medium">
                    {planName}
                  </span>
                </div>
              )}
            </div>
            {!sidebarCollapsed && (
              <ChevronDown className="w-3.5 h-3.5 text-fg-subtle group-hover:text-white transition-colors shrink-0" />
            )}
          </div>

          {/* Nav List */}
          <nav className="space-y-4">
            {/* Primary Section */}
            <div className="space-y-1">
              {primaryNav.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveNav(item.id)}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-surface/10 text-white font-semibold shadow-xs'
                        : 'text-fg-subtle hover:text-white hover:bg-surface/5'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-fg-subtle'}`} />
                      {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                    </div>
                    {!sidebarCollapsed && item.badge && (
                      <span className="px-1.5 py-0.5 rounded-md bg-surface/10 text-[10px] font-mono text-fg-subtle">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* WORKSPACE Section */}
            {!sidebarCollapsed && (
              <div className="pt-2">
                <span className="px-2.5 text-[10px] font-bold tracking-wider text-fg-muted uppercase block mb-1.5">
                  Workspace
                </span>
                <div className="space-y-0.5">
                  {workspaceNav.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeNav === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveNav(item.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                          isActive
                            ? 'bg-surface/10 text-white font-semibold'
                            : 'text-fg-subtle hover:text-white hover:bg-surface/5'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon className="w-4 h-4 shrink-0 text-fg-subtle" />
                          <span className="truncate">{item.label}</span>
                        </div>
                        {item.hasSubmenu && (
                          <ChevronRight className="w-3.5 h-3.5 text-fg-muted" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* DEVELOPERS Section */}
            {!sidebarCollapsed && (
              <div className="pt-2">
                <span className="px-2.5 text-[10px] font-bold tracking-wider text-fg-muted uppercase block mb-1.5">
                  Developers
                </span>
                <div className="space-y-0.5">
                  {developerNav.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeNav === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveNav(item.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                          isActive
                            ? 'bg-surface/10 text-white font-semibold'
                            : 'text-fg-subtle hover:text-white hover:bg-surface/5'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon className="w-4 h-4 shrink-0 text-fg-subtle" />
                          <span className="truncate">{item.label}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </nav>
        </div>

        {/* Bottom Actions: Settings & Logout */}
        <div className="pt-4 border-t border-neutral-800/80 space-y-1">
          <button
            type="button"
            className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
          >
            <Settings className="w-4 h-4 text-fg-subtle" />
            {!sidebarCollapsed && <span>Settings</span>}
          </button>
          <button
            type="button"
            className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-fg-subtle hover:text-red-400 hover:bg-surface/5 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            {!sidebarCollapsed && <span>Log out</span>}
          </button>
        </div>
      </aside>

      {/* 2. MAIN CONTENT AREA matching user screenshot */}
      <main className="flex-1 flex flex-col bg-[#121214] p-6 min-w-0 overflow-y-auto">
        {/* Top Header Bar */}
        <header className="flex items-center justify-between pb-6 border-b border-neutral-800/60 mb-6">
          {/* Breadcrumb matching user screenshot: [Icon] Acme Corp / Home */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-1 rounded-lg text-fg-subtle hover:text-white hover:bg-surface/5 transition-colors cursor-pointer"
            >
              {sidebarCollapsed ? <PanelLeft className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
            </button>
            <div className="flex items-center gap-2 text-xs font-medium text-fg-subtle">
              <span className="text-fg-subtle">{workspaceName}</span>
              <span className="text-fg-body">/</span>
              <span className="text-white font-bold capitalize">{activeNav}</span>
            </div>
          </div>

          {/* Right: Search Box + Avatar */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-36 sm:w-48 bg-[#18181B] border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-white placeholder-fg-subtle focus:outline-hidden focus:border-neutral-700"
              />
            </div>
            <div className="w-8 h-8 rounded-full bg-[#27272A] border border-neutral-700/80 flex items-center justify-center text-xs font-bold text-fg-subtle">
              FC
            </div>
          </div>
        </header>

        {/* Content Body with Matte Skeleton Cards */}
        <div className="space-y-6">
          {/* Row 1: Section Title Placeholder Bar */}
          <div className="w-32 h-5 bg-[#1E1E22] rounded-lg animate-pulse" />

          {/* Row 2: Two prominent stat / metric card panels side by side matching screenshot */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="h-36 bg-[#18181B] border border-neutral-800/80 rounded-2xl p-5 flex flex-col justify-between hover:border-neutral-700 transition-colors">
              <div className="flex justify-between items-start">
                <div className="w-24 h-4 bg-[#242428] rounded-md" />
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="w-28 h-6 bg-[#27272C] rounded-md" />
                <div className="w-36 h-3 bg-[#202024] rounded-sm" />
              </div>
            </div>

            <div className="h-36 bg-[#18181B] border border-neutral-800/80 rounded-2xl p-5 flex flex-col justify-between hover:border-neutral-700 transition-colors">
              <div className="flex justify-between items-start">
                <div className="w-24 h-4 bg-[#242428] rounded-md" />
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="w-28 h-6 bg-[#27272C] rounded-md" />
                <div className="w-36 h-3 bg-[#202024] rounded-sm" />
              </div>
            </div>
          </div>

          {/* Row 3: Section Title Placeholder */}
          <div className="w-40 h-5 bg-[#1E1E22] rounded-lg mt-2" />

          {/* Row 4: 4 Stacked List Rows matching user screenshot */}
          <div className="space-y-2.5">
            {[1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="h-12 bg-[#18181B] border border-neutral-800/70 rounded-xl px-4 flex items-center justify-between hover:border-neutral-700 hover:bg-[#1E1E22]/60 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500/80" />
                  <div className="w-32 sm:w-48 h-3.5 bg-[#25252A] rounded-md" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-16 h-3 bg-[#202024] rounded-sm hidden sm:block" />
                  <div className="w-12 h-5 bg-surface/5 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

