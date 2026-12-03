// Ported from MyUILibrary (SystemStatusMonitoringDashboard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { RefreshCw } from "@/lib/icons";

export type ServiceStatus = 'Operational' | 'Degraded' | 'Down' | 'Maintenance';
export type IncidentSeverity = 'critical' | 'warning' | 'info' | 'resolved';

export interface ServiceRecord {
  id: string;
  name: string;
  region: string;
  latency: string;
  uptime: string;
  status: ServiceStatus;
}

export interface IncidentRecord {
  id: string;
  title: string;
  subtitle: string;
  severity: IncidentSeverity;
}

export interface SystemStatusMonitoringDashboardProps {
  systemTitle?: string;
  incidentCount?: number;
  lastUpdatedText?: string;
  services?: ServiceRecord[];
  incidents?: IncidentRecord[];
  onRefresh?: () => void;
  className?: string;
}

export const DEFAULT_SERVICES: ServiceRecord[] = [
  { id: 's1', name: 'REST API', region: 'us-east-1', latency: '142 ms', uptime: '99.98%', status: 'Operational' },
  { id: 's2', name: 'REST API', region: 'eu-west-1', latency: '168 ms', uptime: '99.95%', status: 'Operational' },
  { id: 's3', name: 'Web app', region: 'global edge', latency: '61 ms', uptime: '100.00%', status: 'Operational' },
  { id: 's4', name: 'Auth service', region: 'us-east-1', latency: '118 ms', uptime: '99.99%', status: 'Operational' },
  { id: 's5', name: 'Postgres primary', region: 'us-east-1', latency: '4 ms', uptime: '99.97%', status: 'Operational' },
  { id: 's6', name: 'Search cluster', region: 'us-west-2', latency: '402 ms', uptime: '99.62%', status: 'Degraded' },
  { id: 's7', name: 'Webhooks worker', region: 'us-east-1', latency: '-', uptime: '96.20%', status: 'Down' },
  { id: 's8', name: 'Object storage', region: 'eu-west-1', latency: '33 ms', uptime: '99.99%', status: 'Operational' },
  { id: 's9', name: 'Analytics pipeline', region: 'us-west-2', latency: '-', uptime: '-', status: 'Maintenance' },
];

export const DEFAULT_INCIDENTS: IncidentRecord[] = [
  {
    id: 'inc-1',
    title: 'Elevated search latency in us-west-2',
    subtitle: 'Investigating · 14 min ago',
    severity: 'warning',
  },
  {
    id: 'inc-2',
    title: 'Webhook delivery failures',
    subtitle: 'Identified · 38 min ago',
    severity: 'critical',
  },
  {
    id: 'inc-3',
    title: 'Analytics backfill maintenance',
    subtitle: 'Scheduled · 2 hours ago',
    severity: 'info',
  },
  {
    id: 'inc-4',
    title: 'Auth latency spike',
    subtitle: 'Resolved · Yesterday',
    severity: 'resolved',
  },
  {
    id: 'inc-5',
    title: 'CDN cache purge delays',
    subtitle: 'Resolved · 2 days ago',
    severity: 'resolved',
  },
  {
    id: 'inc-6',
    title: 'Postgres failover drill',
    subtitle: 'Resolved · Mar 4',
    severity: 'resolved',
  },
  {
    id: 'inc-7',
    title: 'Rate limit errors on /v1/events',
    subtitle: 'Resolved · Mar 2',
    severity: 'resolved',
  },
];

export const SystemStatusMonitoringDashboard: React.FC<SystemStatusMonitoringDashboardProps> = ({
  systemTitle = 'System status',
  incidentCount = 2,
  lastUpdatedText = 'Updated 2 min ago',
  services = DEFAULT_SERVICES,
  incidents = DEFAULT_INCIDENTS,
  onRefresh,
  className = '',
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshClick = () => {
    setIsRefreshing(true);
    onRefresh?.();
    setTimeout(() => setIsRefreshing(false), 800);
  };

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-5 sm:p-7 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-surface/5">
        <div className="flex items-center gap-3 text-left">
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {systemTitle}
          </h2>
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>{incidentCount} incidents open</span>
          </div>
        </div>

        {/* Refresh & Updated Text */}
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <span className="text-xs text-fg-muted font-mono">
            {lastUpdatedText}
          </span>
          <button
            type="button"
            onClick={handleRefreshClick}
            className="px-3 py-1.5 rounded-xl bg-[#14161F] hover:bg-[#1C1F2B] border border-surface/10 text-xs font-semibold text-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-fg-subtle ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* ================= 4 KPI CARDS WITH SPARKLINES ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Uptime */}
        <div className="rounded-2xl bg-[#0F1117] border border-surface/5 p-4 text-left flex justify-between items-center">
          <div className="space-y-1">
            <span className="text-xs text-fg-subtle font-medium">Uptime, 30 days</span>
            <div className="text-xl font-bold text-white font-mono">99.98%</div>
            <div className="text-[11px] font-mono text-emerald-400 font-medium">
              +0.02 pp <span className="text-fg-muted">vs. prior period</span>
            </div>
          </div>
          {/* Sparkline SVG */}
          <div className="w-14 h-8 shrink-0">
            <svg viewBox="0 0 60 30" className="w-full h-full overflow-visible">
              <path
                d="M 2 24 L 15 22 L 28 25 L 42 14 L 56 12"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* KPI 2: Open incidents */}
        <div className="rounded-2xl bg-[#0F1117] border border-surface/5 p-4 text-left flex justify-between items-center">
          <div className="space-y-1">
            <span className="text-xs text-fg-subtle font-medium">Open incidents</span>
            <div className="text-xl font-bold text-white font-mono">2</div>
            <div className="text-[11px] font-mono text-rose-400 font-medium">
              +1 <span className="text-fg-muted">vs. prior period</span>
            </div>
          </div>
          {/* Sparkline SVG */}
          <div className="w-14 h-8 shrink-0">
            <svg viewBox="0 0 60 30" className="w-full h-full overflow-visible">
              <path
                d="M 2 12 L 15 24 L 28 14 L 42 22 L 56 16"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* KPI 3: P95 latency */}
        <div className="rounded-2xl bg-[#0F1117] border border-surface/5 p-4 text-left flex justify-between items-center">
          <div className="space-y-1">
            <span className="text-xs text-fg-subtle font-medium">P95 latency</span>
            <div className="text-xl font-bold text-white font-mono">142 ms</div>
            <div className="text-[11px] font-mono text-rose-400 font-medium">
              +18 ms <span className="text-fg-muted">vs. prior period</span>
            </div>
          </div>
          {/* Sparkline SVG */}
          <div className="w-14 h-8 shrink-0">
            <svg viewBox="0 0 60 30" className="w-full h-full overflow-visible">
              <path
                d="M 2 24 L 16 20 L 30 22 L 44 14 L 56 10"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* KPI 4: Error rate */}
        <div className="rounded-2xl bg-[#0F1117] border border-surface/5 p-4 text-left flex justify-between items-center">
          <div className="space-y-1">
            <span className="text-xs text-fg-subtle font-medium">Error rate</span>
            <div className="text-xl font-bold text-white font-mono">0.04%</div>
            <div className="text-[11px] font-mono text-emerald-400 font-medium">
              -0.01 pp <span className="text-fg-muted">vs. prior period</span>
            </div>
          </div>
          {/* Sparkline SVG */}
          <div className="w-14 h-8 shrink-0">
            <svg viewBox="0 0 60 30" className="w-full h-full overflow-visible">
              <path
                d="M 2 10 L 15 14 L 28 8 L 42 22 L 56 18"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM SPLIT GRID: SERVICES (LEFT) & INCIDENTS (RIGHT) ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Services Table (lg:col-span-7) */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0F1117] border border-surface/5 p-5 text-left space-y-4">
          <h3 className="text-sm font-bold text-white tracking-tight">
            Services
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-surface/5 text-fg-muted font-mono text-[11px]">
                  <th className="py-2.5 px-3 font-medium">Service</th>
                  <th className="py-2.5 px-3 font-medium">Latency</th>
                  <th className="py-2.5 px-3 font-medium">Uptime</th>
                  <th className="py-2.5 px-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface/[0.03]">
                {services.map((s) => (
                  <tr key={s.id} className="hover:bg-surface/[0.02] transition-colors">
                    {/* Service & Region */}
                    <td className="py-2.5 px-3">
                      <div className="flex flex-col leading-tight">
                        <span className="font-semibold text-white">{s.name}</span>
                        <span className="text-[10px] font-mono text-fg-muted">{s.region}</span>
                      </div>
                    </td>

                    {/* Latency */}
                    <td className="py-2.5 px-3 font-mono text-fg-subtle">
                      {s.latency}
                    </td>

                    {/* Uptime */}
                    <td className="py-2.5 px-3 font-mono text-fg-subtle">
                      {s.uptime}
                    </td>

                    {/* Status Dot & Label */}
                    <td className="py-2.5 px-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            s.status === 'Operational'
                              ? 'bg-emerald-400'
                              : s.status === 'Degraded'
                              ? 'bg-amber-400'
                              : s.status === 'Down'
                              ? 'bg-rose-500'
                              : 'bg-blue-400'
                          }`}
                        />
                        <span className="text-fg-subtle">{s.status}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Incidents List (lg:col-span-5) */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0F1117] border border-surface/5 p-5 text-left space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white tracking-tight">
              Incidents
            </h3>
            <span className="w-5 h-5 rounded-md bg-[#1C1F2B] border border-surface/5 text-[11px] font-mono font-bold text-fg-subtle flex items-center justify-center">
              {incidents.length}
            </span>
          </div>

          <div className="space-y-2">
            {incidents.map((inc) => {
              const dotColor =
                inc.severity === 'critical'
                  ? 'bg-rose-500'
                  : inc.severity === 'warning'
                  ? 'bg-amber-400'
                  : inc.severity === 'info'
                  ? 'bg-blue-400'
                  : 'bg-fg-muted';

              return (
                <div
                  key={inc.id}
                  className="rounded-xl bg-[#14161F] hover:bg-[#1A1D28] border border-surface/5 p-3 text-left transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColor}`} />
                    <h4 className="text-xs font-semibold text-white tracking-tight leading-snug group-hover:text-blue-200">
                      {inc.title}
                    </h4>
                  </div>
                  <p className="text-[11px] text-fg-subtle pl-3.5 pt-1">
                    {inc.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const CloudSystemStatusDashboard = SystemStatusMonitoringDashboard;
export const DevopsHealthIncidentDashboard = SystemStatusMonitoringDashboard;
export const ServiceHealthMonitoringGrid = SystemStatusMonitoringDashboard;

