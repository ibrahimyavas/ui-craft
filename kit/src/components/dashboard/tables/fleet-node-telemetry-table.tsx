// Ported from MyUILibrary (FleetNodeTelemetryTable) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Search, ChevronDown, ArrowDown } from "@/lib/icons";

export type NodeStatus = 'Critical' | 'Warning' | 'Healthy';

export interface FleetNodeItem {
  id: string;
  name: string;
  role: string;
  region: string;
  status: NodeStatus;
  cpuPercent: number;
  memoryPercent: number;
  diskPercent: number;
  alertNote?: string;
}

export interface FleetNodeTelemetryTableProps {
  fleetTitle?: string;
  fleetSubtitle?: string;
  initialNodes?: FleetNodeItem[];
  className?: string;
}

export const DEFAULT_FLEET_NODES: FleetNodeItem[] = [
  {
    id: 'node-1',
    name: 'api-eu-02',
    role: 'API',
    region: 'eu-west-1',
    status: 'Critical',
    cpuPercent: 91,
    memoryPercent: 78,
    diskPercent: 41,
    alertNote: 'CPU has been pinned above 88% for 22 minutes. Shed traffic or add a node.',
  },
  {
    id: 'node-2',
    name: 'worker-eu-01',
    role: 'Worker',
    region: 'eu-west-1',
    status: 'Healthy',
    cpuPercent: 58,
    memoryPercent: 71,
    diskPercent: 55,
  },
  {
    id: 'node-3',
    name: 'db-primary',
    role: 'Database',
    region: 'eu-west-1',
    status: 'Warning',
    cpuPercent: 52,
    memoryPercent: 84,
    diskPercent: 66,
  },
  {
    id: 'node-4',
    name: 'api-eu-01',
    role: 'API',
    region: 'eu-west-1',
    status: 'Healthy',
    cpuPercent: 44,
    memoryPercent: 62,
    diskPercent: 38,
  },
  {
    id: 'node-5',
    name: 'worker-us-01',
    role: 'Worker',
    region: 'us-east-1',
    status: 'Warning',
    cpuPercent: 36,
    memoryPercent: 49,
    diskPercent: 87,
  },
  {
    id: 'node-6',
    name: 'edge-ap-01',
    role: 'Edge',
    region: 'ap-south-1',
    status: 'Healthy',
    cpuPercent: 29,
    memoryPercent: 41,
    diskPercent: 22,
  },
  {
    id: 'node-7',
    name: 'db-replica-01',
    role: 'Database',
    region: 'us-east-1',
    status: 'Healthy',
    cpuPercent: 21,
    memoryPercent: 47,
    diskPercent: 64,
  },
  {
    id: 'node-8',
    name: 'cache-eu-01',
    role: 'Cache',
    region: 'eu-west-1',
    status: 'Healthy',
    cpuPercent: 18,
    memoryPercent: 33,
    diskPercent: 12,
  },
];

export const FleetNodeTelemetryTable: React.FC<FleetNodeTelemetryTableProps> = ({
  fleetTitle = 'Fleet',
  fleetSubtitle = '8 nodes · 3 need attention · sampled 30s ago',
  initialNodes = DEFAULT_FLEET_NODES,
  className = '',
}) => {
  const [nodes] = useState<FleetNodeItem[]>(initialNodes);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion] = useState('All regions');

  const filteredNodes = nodes.filter((node) => {
    const matchesSearch =
      node.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion =
      selectedRegion === 'All regions' || node.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  const getStatusBadge = (status: NodeStatus) => {
    switch (status) {
      case 'Critical':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-400">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            Critical
          </span>
        );
      case 'Warning':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            Warning
          </span>
        );
      case 'Healthy':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-subtle">
            <span className="w-1.5 h-1.5 rounded-full bg-fg-muted" />
            Healthy
          </span>
        );
    }
  };

  const renderGauge = (label: string, value: number, isCritical = false) => {
    const barColor = isCritical
      ? 'bg-red-500'
      : value >= 70
      ? 'bg-amber-400'
      : 'bg-surface';

    const textColor = isCritical ? 'text-red-400' : 'text-fg-subtle';

    return (
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="text-fg-muted">{label}</span>
          <span className={`font-semibold ${textColor}`}>{value}%</span>
        </div>
        <div className="w-full h-1 bg-inverse rounded-full overflow-hidden">
          <div
            className={`h-full ${barColor} rounded-full transition-all duration-300`}
            style={{ width: `${value}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-5 ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left pb-4 border-b border-surface/5">
        <div className="space-y-0.5">
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {fleetTitle}
          </h3>
          <p className="text-xs text-fg-subtle font-mono">
            {fleetSubtitle}
          </p>
        </div>

        {/* Controls: Region dropdown & Search */}
        <div className="flex items-center gap-3 self-start sm:self-auto">
          {/* Region Dropdown */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#12141C] border border-surface/5 text-xs text-fg-subtle cursor-pointer hover:border-surface/20 transition-all">
            <span>{selectedRegion}</span>
            <ChevronDown className="w-3.5 h-3.5 text-fg-muted" />
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-fg-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search host or role"
              className="pl-8 pr-3 py-1.5 rounded-xl bg-[#12141C] border border-surface/5 text-xs text-white placeholder-fg-subtle focus:outline-none focus:border-surface/20 transition-all w-44 sm:w-52"
            />
          </div>
        </div>
      </div>

      {/* ================= FLEET TABLE ================= */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface/5 text-fg-muted font-mono text-[11px]">
              <th className="py-2.5 px-3 font-medium">Node</th>
              <th className="py-2.5 px-3 font-medium">Status</th>
              <th className="py-2.5 px-4 font-medium min-w-[120px]">
                <div className="flex items-center gap-1 text-white">
                  <span>CPU</span>
                  <ArrowDown className="w-3 h-3" />
                </div>
              </th>
              <th className="py-2.5 px-4 font-medium min-w-[120px]">Memory</th>
              <th className="py-2.5 px-4 font-medium min-w-[120px]">Disk</th>
            </tr>
          </thead>
          <tbody>
            {filteredNodes.map((node) => (
              <tr
                key={node.id}
                className="border-b border-surface/[0.03] hover:bg-surface/[0.02] transition-colors"
              >
                {/* Node & Alert Note */}
                <td className="py-3 px-3">
                  <div className="space-y-0.5">
                    <div className="font-semibold text-white tracking-tight">
                      {node.name}
                    </div>
                    <div className="text-[11px] text-fg-muted font-mono">
                      {node.role} · {node.region}
                    </div>
                    {node.alertNote && (
                      <p className="text-[11px] text-red-400 font-sans pt-1">
                        {node.alertNote}
                      </p>
                    )}
                  </div>
                </td>

                {/* Status Badge */}
                <td className="py-3 px-3 align-top pt-4">
                  {getStatusBadge(node.status)}
                </td>

                {/* CPU Bar */}
                <td className="py-3 px-4 align-top pt-3.5">
                  {renderGauge('CPU', node.cpuPercent, node.cpuPercent >= 90)}
                </td>

                {/* Memory Bar */}
                <td className="py-3 px-4 align-top pt-3.5">
                  {renderGauge('Memory', node.memoryPercent)}
                </td>

                {/* Disk Bar */}
                <td className="py-3 px-4 align-top pt-3.5">
                  {renderGauge('Disk', node.diskPercent, node.diskPercent >= 85)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= FOOTER ================= */}
      <div className="flex items-center justify-between text-xs font-mono text-fg-muted pt-2 border-t border-surface/5">
        <div>Showing {filteredNodes.length} of {nodes.length} nodes</div>
        <div>Metrics refresh every 30 seconds</div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const InfrastructureFleetTelemetryTable = FleetNodeTelemetryTable;
export const KubernetesClusterNodesGrid = FleetNodeTelemetryTable;
export const ServerHostMetricsMonitor = FleetNodeTelemetryTable;

