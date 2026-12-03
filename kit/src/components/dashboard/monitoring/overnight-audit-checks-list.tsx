// Ported from MyUILibrary (OvernightAuditChecksList) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Search, ChevronDown, ChevronRight } from "@/lib/icons";

export type CheckResult = 'Passed' | 'Needs review' | 'Failed';

export interface AuditCheckItem {
  id: string;
  name: string;
  runCode: string; // e.g. "RUN-8041"
  owner: string;
  result: CheckResult;
  duration: string; // e.g. "14m 22s"
  checkedCount: string; // e.g. "39,420 rows"
  description?: string;
  tags?: string[];
}

export interface OvernightAuditChecksListProps {
  title?: string;
  checks?: AuditCheckItem[];
  defaultExpandedId?: string;
  onCheckClick?: (item: AuditCheckItem) => void;
  className?: string;
}

export const DEFAULT_AUDIT_CHECKS: AuditCheckItem[] = [
  {
    id: 'chk-1',
    name: 'Nightly claims ledger reconciliation',
    runCode: 'RUN-8041',
    owner: 'Asha Malik',
    result: 'Passed',
    duration: '14m 22s',
    checkedCount: '39,420 rows',
    description:
      'Matched carrier claims against the posted warehouse ledger. Two rounding adjustments were carried forward for manager review.',
    tags: ['ledger.carrier_claims', 'warehouse.reconciliations', 's3://ops-ledger/aug-03'],
  },
  {
    id: 'chk-2',
    name: 'Cold-chain incident attachment scan',
    runCode: 'RUN-8042',
    owner: 'Theo Grant',
    result: 'Needs review',
    duration: '6m 09s',
    checkedCount: '812 incidents',
    description:
      'Sensor temperature breach detected during transit segment TR-802. Telemetry logs flagged for manual audit.',
    tags: ['iot.telemetry', 'incident.audit'],
  },
  {
    id: 'chk-3',
    name: 'Vendor master duplicate detection',
    runCode: 'RUN-8043',
    owner: 'Camille Hart',
    result: 'Passed',
    duration: '3m 58s',
    checkedCount: '1,204 vendors',
    description: 'Zero duplicate tax IDs or banking entries discovered across supplier database.',
    tags: ['vendor.master', 'compliance.tax'],
  },
  {
    id: 'chk-4',
    name: 'Freight invoice variance audit for Q3 European lanes',
    runCode: 'RUN-8044',
    owner: 'Jun Park',
    result: 'Failed',
    duration: '1m 12s',
    checkedCount: '0 rows',
    description:
      'Execution terminated prematurely due to missing exchange rate parity table for August.',
    tags: ['finance.fx_rates', 'invoicing.eu'],
  },
  {
    id: 'chk-5',
    name: 'Returns disposition rule check',
    runCode: 'RUN-8045',
    owner: 'Ivy Zhang',
    result: 'Passed',
    duration: '8m 41s',
    checkedCount: '5,109 returns',
    description: 'All reverse logistics items mapped to appropriate restocking workflows.',
    tags: ['returns.disposition', 'warehouse.reverse'],
  },
  {
    id: 'chk-6',
    name: 'Dock appointment overlap detection',
    runCode: 'RUN-8046',
    owner: 'Marcus Lund',
    result: 'Passed',
    duration: '2m 33s',
    checkedCount: '684 appointments',
    description: 'No simultaneous bay schedule conflicts detected across all regional distribution centers.',
    tags: ['dock.scheduling', 'logistics.dispatch'],
  },
  {
    id: 'chk-7',
    name: 'Customs paperwork completeness sweep',
    runCode: 'RUN-8047',
    owner: 'Sofia Martins',
    result: 'Needs review',
    duration: '11m 04s',
    checkedCount: '2,940 shipments',
    description: 'Missing export declaration documents on 3 cross-border freight consignments.',
    tags: ['customs.border', 'freight.export'],
  },
  {
    id: 'chk-8',
    name: 'Inventory shrink threshold review',
    runCode: 'RUN-8048',
    owner: 'Rhea Flores',
    result: 'Passed',
    duration: '5m 27s',
    checkedCount: '18,006 SKUs',
    description: 'Shrink rate variance below 0.02% baseline across active warehouse inventory.',
    tags: ['inventory.shrink', 'warehouse.skus'],
  },
  {
    id: 'chk-9',
    name: 'Carrier SLA breach detection',
    runCode: 'RUN-8049',
    owner: 'Devon Okafor',
    result: 'Passed',
    duration: '4m 15s',
    checkedCount: '3,377 loads',
    description: 'On-time delivery commitment met for 99.4% of assigned third-party carrier routes.',
    tags: ['carrier.sla', 'dispatch.performance'],
  },
];

export const OvernightAuditChecksList: React.FC<OvernightAuditChecksListProps> = ({
  title = 'Overnight checks',
  checks = DEFAULT_AUDIT_CHECKS,
  defaultExpandedId = 'chk-1',
  onCheckClick,
  className = '',
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(defaultExpandedId);
  const [search, setSearch] = useState('');

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const filtered = checks.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.owner.toLowerCase().includes(search.toLowerCase()) ||
      c.runCode.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#0B0C10] text-slate-200 border border-surface/5 p-5 sm:p-7 select-none shadow-2xl ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-surface/5">
        <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
          {title}
        </h2>

        {/* Search Box */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-fg-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search checks"
            className="w-full bg-[#12141A] text-xs text-white placeholder-fg-subtle rounded-xl pl-8 pr-3 py-1.5 border border-surface/5 focus:outline-none focus:border-surface/20 transition-colors"
          />
        </div>
      </div>

      {/* ================= TABLE LIST ================= */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface/5 text-fg-muted font-mono text-[11px]">
              <th className="py-2.5 px-3 font-medium">Check</th>
              <th className="py-2.5 px-3 font-medium">Owner</th>
              <th className="py-2.5 px-3 font-medium">Result</th>
              <th className="py-2.5 px-3 font-medium">Duration</th>
              <th className="py-2.5 px-3 font-medium text-right">Checked</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface/[0.03]">
            {filtered.map((item) => {
              const isExpanded = expandedId === item.id;

              return (
                <React.Fragment key={item.id}>
                  {/* Primary Summary Row */}
                  <tr
                    onClick={() => {
                      toggleExpand(item.id);
                      onCheckClick?.(item);
                    }}
                    className={`hover:bg-surface/[0.02] transition-colors cursor-pointer group ${
                      isExpanded ? 'bg-surface/[0.02]' : ''
                    }`}
                  >
                    {/* Check Name with Expand Icon */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          className="w-5 h-5 rounded-md bg-[#161821] text-fg-subtle group-hover:text-white flex items-center justify-center shrink-0 transition-colors"
                        >
                          {isExpanded ? (
                            <ChevronDown className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <div className="flex flex-col leading-tight">
                          <span className="font-semibold text-white group-hover:text-blue-200">
                            {item.name}
                          </span>
                          <span className="text-[10px] font-mono text-fg-muted">
                            {item.runCode}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Owner */}
                    <td className="py-3 px-3 text-fg-subtle">
                      {item.owner}
                    </td>

                    {/* Result */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1.5 text-fg-subtle">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            item.result === 'Passed'
                              ? 'bg-emerald-400'
                              : item.result === 'Needs review'
                              ? 'bg-amber-400'
                              : 'bg-rose-500'
                          }`}
                        />
                        <span>{item.result}</span>
                      </div>
                    </td>

                    {/* Duration */}
                    <td className="py-3 px-3 font-mono text-fg-subtle">
                      {item.duration}
                    </td>

                    {/* Checked Count */}
                    <td className="py-3 px-3 font-mono text-fg-subtle text-right">
                      {item.checkedCount}
                    </td>
                  </tr>

                  {/* Expanded Detail Panel */}
                  {isExpanded && item.description && (
                    <tr className="bg-[#0E1017]/70 border-b border-surface/[0.04]">
                      <td colSpan={5} className="py-3.5 px-4 pl-11 text-left space-y-3">
                        <p className="text-xs text-fg-subtle leading-relaxed max-w-3xl">
                          {item.description}
                        </p>
                        {item.tags && (
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {item.tags.map((t, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded-md bg-[#171923] border border-surface/5 font-mono text-[10px] text-fg-subtle"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ================= FOOTER COUNT ================= */}
      <div className="pt-4 mt-2 border-t border-surface/5 text-left">
        <span className="text-[11px] font-mono text-fg-muted">
          Showing {filtered.length} of {checks.length} overnight checks
        </span>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const OvernightOperationsAudit = OvernightAuditChecksList;
export const ExpandableAuditChecksTable = OvernightAuditChecksList;
export const SystemHealthChecksList = OvernightAuditChecksList;

