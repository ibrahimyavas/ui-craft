// Ported from MyUILibrary (RevenueChart) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/format";
import { useTheme } from "@/lib/kit-config";
import { TimeRange, RevenueDataPoint } from "@/components/dashboard/_shared/dashboard.types";
import { REVENUE_CHART_DATA } from "@/components/dashboard/_shared/dashboard.data";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { BarChart3, TrendingUp, ArrowUpRight } from "@/lib/icons";

export interface RevenueChartProps {
  className?: string;
  defaultTimeRange?: TimeRange;
  collapsible?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const RevenueChart: React.FC<RevenueChartProps> = ({
  className,
  defaultTimeRange = '7d',
  collapsible = false,
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const [timeRange, setTimeRange] = useState<TimeRange>(defaultTimeRange);
  const [chartType, setChartType] = useState<'area' | 'bar'>('area');
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const data: RevenueDataPoint[] = REVENUE_CHART_DATA[timeRange] || REVENUE_CHART_DATA['7d'];

  const totalRevenue = data.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalProfit = data.reduce((acc, curr) => acc + curr.profit, 0);
  const totalExpenses = data.reduce((acc, curr) => acc + curr.expenses, 0);

  const timeRangeTabs = [
    { id: '7d', label: '7 Gün' },
    { id: '30d', label: '30 Gün' },
    { id: '90d', label: '3 Ay' },
    { id: '12m', label: '12 Ay' },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-line p-3.5 rounded-xl shadow-xl">
          <p className="text-xs font-semibold text-fg-muted mb-2">{label}</p>
          <div className="space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                Gelir:
              </span>
              <span className="font-bold text-fg ">
                {formatCurrency(payload[0]?.value || 0)}
              </span>
            </div>
            {payload[1] && (
              <div className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Kâr:
                </span>
                <span className="font-bold text-fg ">
                  {formatCurrency(payload[1]?.value || 0)}
                </span>
              </div>
            )}
            {payload[2] && (
              <div className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-1.5 text-fg-muted font-medium">
                  <span className="w-2 h-2 rounded-full bg-fg-subtle" />
                  Gider:
                </span>
                <span className="font-bold text-fg ">
                  {formatCurrency(payload[2]?.value || 0)}
                </span>
              </div>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className={className}>
      <CardHeader variant="bar"
        collapsible={collapsible}
        isCollapsed={isCollapsed}
        onToggleCollapse={onToggleCollapse}
        badgeContent={isCollapsed ? <Badge size="sm" tone="neutral" casing="normal">Gizlendi</Badge> : undefined}
        className="flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            Finansal Performans & Gelir Trendi
          </CardTitle>
          <CardDescription>
            Dönemsel brüt gelir, net kâr ve gider analizleri
          </CardDescription>
        </div>

        {!isCollapsed && (
          <div
            className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end"
            onClick={(e) => e.stopPropagation()}
          >
            <SegmentedControl
              aria-label="Zaman aralığı"
              size="sm"
              options={timeRangeTabs.map((t) => ({ value: t.id, label: t.label }))}
              value={timeRange}
              onValueChange={(id) => setTimeRange(id as TimeRange)}
            />

            <div className="flex items-center bg-canvas-subtle p-1 rounded-xl">
              <button
                onClick={() => setChartType('area')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  chartType === 'area'
                    ? 'bg-surface text-blue-600 shadow-sm font-semibold'
                    : 'text-fg-muted hover:text-fg '
                }`}
                title="Alan Grafiği"
              >
                <TrendingUp className="w-4 h-4" />
              </button>
              <button
                onClick={() => setChartType('bar')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  chartType === 'bar'
                    ? 'bg-surface text-blue-600 shadow-sm font-semibold'
                    : 'text-fg-muted hover:text-fg '
                }`}
                title="Sütun Grafiği"
              >
                <BarChart3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent isCollapsed={isCollapsed}>
        {/* Quick KPI Bar under header */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 p-4 bg-surface-muted/80 rounded-xl border border-line ">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-fg-muted ">Dönem Geliri</p>
              <p className="text-lg font-bold text-fg mt-0.5">
                {formatCurrency(totalRevenue)}
              </p>
            </div>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-lg flex items-center">
              <ArrowUpRight className="w-3 h-3 mr-0.5" /> %14.2
            </span>
          </div>

          <div className="flex items-center justify-between sm:border-l border-line sm:pl-4">
            <div>
              <p className="text-xs text-fg-muted ">Net Kâr</p>
              <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                {formatCurrency(totalProfit)}
              </p>
            </div>
            <span className="text-xs text-fg-subtle">Marj: %{Math.round((totalProfit / totalRevenue) * 100)}</span>
          </div>

          <div className="flex items-center justify-between sm:border-l border-line sm:pl-4">
            <div>
              <p className="text-xs text-fg-muted ">Toplam Gider</p>
              <p className="text-lg font-bold text-fg mt-0.5">
                {formatCurrency(totalExpenses)}
              </p>
            </div>
            <span className="text-xs text-fg-subtle">Sabit + Değişken</span>
          </div>
        </div>

        {/* Chart View */}
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'area' ? (
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={isDark ? '#1E293B' : '#E2E8F0'}
                />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }}
                  tickFormatter={(val) => `₺${val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3B82F6"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
                <Area
                  type="monotone"
                  dataKey="profit"
                  stroke="#10B981"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorProfit)"
                />
              </AreaChart>
            ) : (
              <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={isDark ? '#1E293B' : '#E2E8F0'}
                />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: isDark ? '#94A3B8' : '#64748B', fontSize: 12 }}
                  tickFormatter={(val) => `₺${val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="profit" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
