// Ported from MyUILibrary (WiredHubIntegrationFeature) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  Database,
  Activity,
  Cloud,
  Bell,
  GitBranch,
  PlayCircle,
  Network,
  ArrowRight,
  CheckCircle2,
} from "@/lib/icons";

export interface HubNode {
  id: string;
  name: string;
  icon: React.ReactNode;
  positionClass: string;
  status: string;
}

export interface WiredHubIntegrationFeatureProps {
  badgeLabel?: string;
  headlineLine1?: string;
  headlineLine2?: string;
  description?: string;
  connectBtnText?: string;
  streamingBadgeText?: string;
  onConnectClick?: () => void;
  className?: string;
}

export const WiredHubIntegrationFeature: React.FC<WiredHubIntegrationFeatureProps> = ({
  badgeLabel = '// INTEGRATIONS',
  headlineLine1 = 'Every tool you run,',
  headlineLine2 = 'wired into one hub',
  description = 'Code, clouds, pipelines, datastores, and alerting meet in one calm control plane. Relay listens to every source and routes each signal to the person who can act on it.',
  connectBtnText = 'Connect a source',
  streamingBadgeText = '42 sources streaming',
  onConnectClick,
  className = '',
}) => {
  const [activeNodeId, setActiveNodeId] = useState<string>('db');

  const nodes: HubNode[] = [
    {
      id: 'db',
      name: 'Databases',
      icon: <Database className="w-4 h-4 text-cyan-400" />,
      positionClass: 'top-2 left-1/2 -translate-x-1/2',
      status: 'PostgreSQL, Redis & ClickHouse bağlı',
    },
    {
      id: 'obs',
      name: 'Observability',
      icon: <Activity className="w-4 h-4 text-purple-400" />,
      positionClass: 'top-10 right-4 sm:right-6',
      status: 'OpenTelemetry & Datadog akıyor',
    },
    {
      id: 'cloud',
      name: 'Cloud',
      icon: <Cloud className="w-4 h-4 text-blue-400" />,
      positionClass: 'bottom-10 right-4 sm:right-6',
      status: 'AWS, GCP & Cloudflare aktif',
    },
    {
      id: 'alert',
      name: 'Alerting',
      icon: <Bell className="w-4 h-4 text-amber-400" />,
      positionClass: 'bottom-2 left-1/2 -translate-x-1/2',
      status: 'PagerDuty & Slack entegrasyonu hazır',
    },
    {
      id: 'repos',
      name: 'Repositories',
      icon: <GitBranch className="w-4 h-4 text-emerald-400" />,
      positionClass: 'bottom-10 left-4 sm:left-6',
      status: 'GitHub & GitLab webhookları dinleniyor',
    },
    {
      id: 'cicd',
      name: 'CI/CD',
      icon: <PlayCircle className="w-4 h-4 text-indigo-400" />,
      positionClass: 'top-10 left-4 sm:left-6',
      status: 'GitHub Actions & ArgoCD senkronize',
    },
  ];

  const activeNode = nodes.find((n) => n.id === activeNodeId) || nodes[0];

  return (
    <section
      className={`relative w-full rounded-3xl bg-[#090A0E] border border-surface/10 text-white overflow-hidden p-6 sm:p-12 lg:p-16 shadow-2xl flex flex-col justify-center text-left select-none ${className}`}
    >
      {/* Top Left "NEW" Tag */}
      <div className="absolute top-4 left-4 z-20">
        <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 font-mono text-[10px] font-bold tracking-wider uppercase">
          NEW
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Text & Buttons */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <span className="font-mono text-xs font-semibold text-fg-subtle tracking-wider mb-3">
            {badgeLabel}
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
            <span className="block">{headlineLine1}</span>
            <span className="block text-slate-200">{headlineLine2}</span>
          </h2>

          <p className="mt-4 text-xs sm:text-sm text-fg-subtle leading-relaxed font-normal max-w-md">
            {description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onConnectClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface hover:bg-canvas-subtle active:scale-95 text-fg font-semibold text-xs transition-all cursor-pointer shadow-lg shadow-white/5"
            >
              <span>{connectBtnText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface/5 border border-surface/10 text-fg-subtle text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{streamingBadgeText}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Radial Hub & Spoke Orbit Architecture */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
          <div className="relative w-72 h-72 sm:w-88 sm:h-88 rounded-full border border-surface/10 flex items-center justify-center">
            {/* Inner orbit ring */}
            <div className="absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full border border-dashed border-surface/15 animate-spin duration-[60s]" />

            {/* Radial Hub Center */}
            <div className="relative z-20 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#141620] border border-surface/20 flex flex-col items-center justify-center shadow-2xl">
              <Network className="w-7 h-7 text-white" />
              <span className="text-[9px] font-mono text-fg-subtle font-bold mt-1 tracking-wider">
                RELAY HUB
              </span>
            </div>

            {/* Orbit Satellite Nodes */}
            {nodes.map((node) => {
              const isSelected = node.id === activeNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  className={`absolute ${node.positionClass} z-30 flex flex-col items-center gap-1 p-2 rounded-xl transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-surface/20 border border-surface/40 scale-110 shadow-lg'
                      : 'bg-[#10121A]/90 hover:bg-surface/10 border border-surface/10'
                  }`}
                >
                  <div className="w-7 h-7 rounded-lg bg-black/40 flex items-center justify-center">
                    {node.icon}
                  </div>
                  <span className="text-[10px] font-semibold text-slate-200">
                    {node.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Node Live Status Pill */}
          <div className="mt-4 px-3 py-1.5 rounded-full bg-surface/5 border border-surface/10 text-[11px] text-fg-subtle flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-semibold text-white">{activeNode.name}:</span>
            <span>{activeNode.status}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

