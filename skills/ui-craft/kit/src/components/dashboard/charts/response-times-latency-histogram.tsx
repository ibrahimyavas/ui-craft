// Ported from MyUILibrary (ResponseTimesLatencyHistogram) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ArrowDown, ArrowUp, ArrowDown as ArrowDownIcon } from "@/lib/icons";

export interface RouteLatencyItem {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  reqPerSec: number;
  p50: string;
  p90: string;
  p99: string;
  isP99OverBudget?: boolean;
  errorRate: string;
}

export interface HistogramBucket {
  range: string;
  heightPercent: number; // 0 - 100
  isViolating?: boolean;
}

export interface ResponseTimesLatencyHistogramProps {
  title?: string;
  subtitle?: string;
  budgetAlert?: string;
  initialRoutes?: RouteLatencyItem[];
  className?: string;
}

export const DEFAULT_LATENCY_BUCKETS: HistogramBucket[] = [
  { range: '0-50', heightPercent: 12 },
  { range: '50-100', heightPercent: 24 },
  { range: '100-200', heightPercent: 48 },
  { range: '200-300', heightPercent: 72 },
  { range: '300-500', heightPercent: 95 },
  { range: '500-800', heightPercent: 68 },
  { range: '0.8-1.2s', heightPercent: 42 },
  { range: '1.2-2s', heightPercent: 34, isViolating: true },
  { range: '2-4s', heightPercent: 28, isViolating: true },
  { range: '4s+', heightPercent: 22, isViolating: true },
];

export const DEFAULT_LATENCY_ROUTES: RouteLatencyItem[] = [
  {
    id: 'r-1',
    method: 'POST',
    path: '/v2/checkout',
    reqPerSec: 184,
    p50: '412ms',
    p90: '1.18s',
    p99: '8.42s',
    isP99OverBudget: true,
    errorRate: '2.4%',
  },
  {
    id: 'r-2',
    method: 'POST',
    path: '/v2/invoices',
    reqPerSec: 76,
    p50: '288ms',
    p90: '640ms',
    p99: '1.81s',
    isP99OverBudget: true,
    errorRate: '0.9%',
  },
  {
    id: 'r-3',
    method: 'GET',
    path: '/v2/search',
    reqPerSec: 618,
    p50: '128ms',
    p90: '384ms',
    p99: '1.24s',
    isP99OverBudget: true,
    errorRate: '0.4%',
  },
  {
    id: 'r-4',
    method: 'POST',
    path: '/v2/webhooks',
    reqPerSec: 208,
    p50: '74ms',
    p90: '190ms',
    p99: '486ms',
    errorRate: '0.3%',
  },
  {
    id: 'r-5',
    method: 'PUT',
    path: '/v2/profile',
    reqPerSec: 31,
    p50: '66ms',
    p90: '148ms',
    p99: '322ms',
    errorRate: '0.2%',
  },
  {
    id: 'r-6',
    method: 'GET',
    path: '/v2/orders',
    reqPerSec: 942,
    p50: '42ms',
    p90: '96ms',
    p99: '214ms',
    errorRate: '0.1%',
  },
];

export const ResponseTimesLatencyHistogram: React.FC<ResponseTimesLatencyHistogramProps> = ({
  title = 'Response times',
  subtitle = 'Last 24 hours · 2.06M requests · 6 routes',
  budgetAlert = 'p99 over the 2.00s budget',
  initialRoutes = DEFAULT_LATENCY_ROUTES,
  className = '',
}) => {
  const [routes] = useState<RouteLatencyItem[]>(initialRoutes);

  return (
    <div
      className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left pb-4 border-b border-surface/5">
        <div className="space-y-0.5">
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {title}
          </h3>
          <p className="text-xs text-fg-subtle font-mono">
            {subtitle}
          </p>
        </div>

        {/* Budget Alert Pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 self-start sm:self-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
          <span>{budgetAlert}</span>
        </div>
      </div>

      {/* ================= 3 KEY METRICS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
        <div className="p-4 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-1">
          <div className="text-[11px] text-fg-subtle font-mono">
            p50 · /v2/checkout
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white font-mono">412ms</span>
            <span className="inline-flex items-center text-xs font-mono text-emerald-400 font-semibold">
              <ArrowDown className="w-3 h-3 mr-0.5" /> 3.1%
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-1">
          <div className="text-[11px] text-fg-subtle font-mono">
            p90 · /v2/checkout
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white font-mono">1.18s</span>
            <span className="inline-flex items-center text-xs font-mono text-red-400 font-semibold">
              <ArrowUp className="w-3 h-3 mr-0.5" /> 6.4%
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-1">
          <div className="text-[11px] text-fg-subtle font-mono">
            p99 · /v2/checkout
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white font-mono">8.42s</span>
            <span className="inline-flex items-center text-xs font-mono text-red-400 font-semibold">
              <ArrowUp className="w-3 h-3 mr-0.5" /> 21.8%
            </span>
          </div>
        </div>
      </div>

      {/* ================= LATENCY DISTRIBUTION HISTOGRAM ================= */}
      <div className="p-5 rounded-2xl bg-[#0E1016] border border-surface/5 space-y-4 text-left">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-white tracking-tight">
            Latency distribution
          </span>
          <span className="font-mono text-fg-muted text-[11px]">
            122% of requests plotted
          </span>
        </div>

        {/* Bar Histogram */}
        <div className="h-32 flex items-end gap-1.5 sm:gap-2 pt-4">
          {DEFAULT_LATENCY_BUCKETS.map((bucket) => (
            <div
              key={bucket.range}
              className="flex-1 flex flex-col items-center gap-2 h-full justify-end group"
            >
              <div
                className={`w-full rounded-md transition-all ${
                  bucket.isViolating
                    ? 'bg-red-500/80 group-hover:bg-red-400'
                    : 'bg-[#252835] group-hover:bg-fg-muted'
                }`}
                style={{ height: `${bucket.heightPercent}%` }}
              />
              <span className="text-[10px] font-mono text-fg-muted truncate w-full text-center">
                {bucket.range}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= ROUTES BREAKDOWN TABLE ================= */}
      <div className="overflow-x-auto text-left">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface/5 text-fg-muted font-mono text-[11px]">
              <th className="py-2.5 px-3 font-medium">Route</th>
              <th className="py-2.5 px-4 font-medium text-right">Req/s</th>
              <th className="py-2.5 px-4 font-medium text-right">p50</th>
              <th className="py-2.5 px-4 font-medium text-right">p90</th>
              <th className="py-2.5 px-4 font-medium text-right">
                <div className="inline-flex items-center gap-1 text-white">
                  <span>p99</span>
                  <ArrowDownIcon className="w-3 h-3" />
                </div>
              </th>
              <th className="py-2.5 px-4 font-medium text-right">Errors</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((route) => (
              <tr
                key={route.id}
                className="border-b border-surface/[0.03] hover:bg-surface/[0.02] transition-colors"
              >
                {/* Method + Path */}
                <td className="py-3 px-3">
                  <div className="flex items-center gap-2 font-mono">
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        route.method === 'POST'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : route.method === 'PUT'
                          ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}
                    >
                      {route.method}
                    </span>
                    <span className="font-semibold text-white tracking-tight">
                      {route.path}
                    </span>
                  </div>
                </td>

                {/* Req/s */}
                <td className="py-3 px-4 font-mono text-fg-subtle text-right">
                  {route.reqPerSec}
                </td>

                {/* p50 */}
                <td className="py-3 px-4 font-mono text-fg-subtle text-right">
                  {route.p50}
                </td>

                {/* p90 */}
                <td className="py-3 px-4 font-mono text-fg-subtle text-right">
                  {route.p90}
                </td>

                {/* p99 */}
                <td className="py-3 px-4 font-mono text-right font-semibold">
                  <span
                    className={
                      route.isP99OverBudget
                        ? 'text-red-400 font-bold'
                        : 'text-fg-subtle'
                    }
                  >
                    {route.p99}
                  </span>
                </td>

                {/* Errors */}
                <td className="py-3 px-4 font-mono text-fg-subtle text-right">
                  {route.errorRate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const ApiRouteLatencyDistributionTable = ResponseTimesLatencyHistogram;
export const HttpEndpointTelemetryHistogram = ResponseTimesLatencyHistogram;
export const PerformanceLatencyBudgetReport = ResponseTimesLatencyHistogram;

