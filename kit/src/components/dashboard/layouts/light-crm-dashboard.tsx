// Ported from MyUILibrary (LightCrmDashboard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  LayoutDashboard,
  DollarSign,
  Users,
  ShoppingBag,
  Package,
  FileText,
  BarChart3,
  UserCheck,
  Settings,
  HelpCircle,
  Bell,
  Shield,
  Layers } from "@/lib/icons";

export const LightCrmDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, badge: '3' },
    { id: 'sales', label: 'Sales', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'new-site', label: 'New Site', icon: <Layers className="w-4 h-4" /> },
    { id: 'products', label: 'Products', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'logs', label: 'Logs', icon: <FileText className="w-4 h-4" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'members', label: 'Members', icon: <Users className="w-4 h-4" /> },
  ];

  const recentActivities = [
    { id: '1', title: 'New sale recorded', subtitle: 'Order #1256 completed', time: '2 mins ago', icon: <DollarSign className="w-3.5 h-3.5 text-emerald-500" />, iconBg: 'bg-emerald-50' },
    { id: '2', title: 'New user registered', subtitle: 'sarah.smith@example.com joined', time: '15 mins ago', icon: <UserCheck className="w-3.5 h-3.5 text-blue-500" />, iconBg: 'bg-blue-50' },
    { id: '3', title: 'Product updated', subtitle: 'iPhone 15 Pro stock updated', time: '1 hour ago', icon: <Package className="w-3.5 h-3.5 text-amber-500" />, iconBg: 'bg-amber-50' },
    { id: '4', title: 'System maintenance', subtitle: 'Scheduled backup completed', time: '3 hours ago', icon: <Shield className="w-3.5 h-3.5 text-purple-500" />, iconBg: 'bg-purple-50' },
    { id: '5', title: 'New notification', subtitle: 'Marketing campaign results', time: '5 hours ago', icon: <Bell className="w-3.5 h-3.5 text-rose-500" />, iconBg: 'bg-rose-50' },
  ];

  const topProducts = [
    { name: 'iPhone 15 Pro', price: '$945' },
    { name: 'MacBook Air M2', price: '$1129' },
    { name: 'AirPods Pro', price: '$247' },
    { name: 'iPad Air', price: '$587' },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto rounded-3xl overflow-hidden border border-line/90 bg-[#F8FAFC] text-fg shadow-2xl flex flex-col md:flex-row select-none">
      {/* ========================================================================= */}
      {/* 1. LEFT LIGHT SIDEBAR */}
      {/* ========================================================================= */}
      <aside className="w-full md:w-56 bg-surface border-r border-line/80 p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          {/* Workspace Title */}
          <div className="flex items-center gap-2.5 px-2">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-xs shadow-sm">
              T
            </div>
            <div>
              <span className="font-bold text-xs text-fg block leading-tight">Team Leading</span>
              <span className="text-[10px] text-fg-subtle font-mono">Pro Plan</span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 font-bold border border-blue-100 shadow-2xs'
                      : 'text-fg-body hover:bg-surface-muted'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-blue-600 text-white font-mono font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Account Bottom Links */}
        <div className="space-y-1 pt-4 border-t border-line">
          <span className="text-[10px] font-bold text-fg-subtle uppercase tracking-wider px-2 block">Account</span>
          <button className="w-full flex items-center gap-2.5 px-3 py-1.5 text-xs text-fg-body hover:bg-surface-muted rounded-xl">
            <Settings className="w-4 h-4 text-fg-subtle" />
            <span>Settings</span>
          </button>
          <button className="w-full flex items-center gap-2.5 px-3 py-1.5 text-xs text-fg-body hover:bg-surface-muted rounded-xl">
            <HelpCircle className="w-4 h-4 text-fg-subtle" />
            <span>Help & Support</span>
          </button>
        </div>
      </aside>

      {/* ========================================================================= */}
      {/* 2. MAIN DASHBOARD CONTENT */}
      {/* ========================================================================= */}
      <main className="flex-1 p-6 space-y-6 overflow-y-auto">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-fg">Dashboard</h1>
            <p className="text-xs text-fg-muted">Welcome back to your dashboard</p>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl bg-surface border border-line/80 text-fg-muted hover:text-fg shadow-2xs">
              <Bell className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 p-1 pl-2 bg-surface border border-line/80 rounded-xl shadow-2xs">
              <span className="text-xs font-bold text-fg">John Doe</span>
              <div className="w-7 h-7 rounded-lg bg-inverse text-white flex items-center justify-center font-bold text-xs">
                JD
              </div>
            </div>
          </div>
        </header>

        {/* Top 4 KPI Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-surface rounded-2xl border border-line/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs text-fg-muted">
              <span>Total Sales</span>
              <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600">
                <DollarSign className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-extrabold text-fg font-mono">$24,567</span>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                +12% from last month
              </span>
            </div>
          </div>

          <div className="p-4 bg-surface rounded-2xl border border-line/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs text-fg-muted">
              <span>Active Users</span>
              <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                <Users className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-extrabold text-fg font-mono">1,234</span>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                +5% from last week
              </span>
            </div>
          </div>

          <div className="p-4 bg-surface rounded-2xl border border-line/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs text-fg-muted">
              <span>Orders</span>
              <div className="p-1.5 rounded-lg bg-purple-50 text-purple-600">
                <Package className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-extrabold text-fg font-mono">458</span>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                +8% from yesterday
              </span>
            </div>
          </div>

          <div className="p-4 bg-surface rounded-2xl border border-line/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs text-fg-muted">
              <span>Products</span>
              <div className="p-1.5 rounded-lg bg-amber-50 text-amber-600">
                <ShoppingBag className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-extrabold text-fg font-mono">89</span>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                +3 new this week
              </span>
            </div>
          </div>
        </div>

        {/* Lower Main Grid: Recent Activity & Quick Stats / Top Products */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 8 Cols: Recent Activity */}
          <div className="lg:col-span-8 p-5 bg-surface rounded-2xl border border-line/80 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h3 className="text-sm font-bold text-fg">Recent Activity</h3>
              <button className="text-xs font-bold text-blue-600 hover:underline">View all</button>
            </div>

            <div className="space-y-3">
              {recentActivities.map((act) => (
                <div key={act.id} className="flex items-center justify-between py-1">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl shrink-0 ${act.iconBg}`}>
                      {act.icon}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-fg block">{act.title}</span>
                      <span className="text-[11px] text-fg-subtle">{act.subtitle}</span>
                    </div>
                  </div>
                  <span className="text-[11px] text-fg-subtle font-mono">{act.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right 4 Cols: Quick Stats & Top Products */}
          <div className="lg:col-span-4 space-y-4">
            {/* Quick Stats */}
            <div className="p-5 bg-surface rounded-2xl border border-line/80 shadow-2xs space-y-3">
              <h3 className="text-xs font-bold text-fg">Quick Stats</h3>
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-fg-muted">Conversion Rate</span>
                    <span className="font-bold text-fg">3.2%</span>
                  </div>
                  <div className="h-1.5 w-full bg-canvas-subtle rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: '32%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-fg-muted">Bounce Rate</span>
                    <span className="font-bold text-fg">45%</span>
                  </div>
                  <div className="h-1.5 w-full bg-canvas-subtle rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '45%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-fg-muted">Page Views</span>
                    <span className="font-bold text-fg">8.7k</span>
                  </div>
                  <div className="h-1.5 w-full bg-canvas-subtle rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '87%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Top Products */}
            <div className="p-5 bg-surface rounded-2xl border border-line/80 shadow-2xs space-y-3">
              <h3 className="text-xs font-bold text-fg">Top Products</h3>
              <div className="space-y-2">
                {topProducts.map((p) => (
                  <div key={p.name} className="flex items-center justify-between text-xs py-1 border-b border-line last:border-none">
                    <span className="text-fg-body font-medium">{p.name}</span>
                    <span className="font-bold text-fg font-mono">{p.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

