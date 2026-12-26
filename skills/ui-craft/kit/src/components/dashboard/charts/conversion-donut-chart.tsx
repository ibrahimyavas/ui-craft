// Ported from MyUILibrary (ConversionDonutChart) onto kit tokens.
import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { CATEGORY_DISTRIBUTION } from "@/components/dashboard/_shared/dashboard.data";
import { PieChart as PieIcon } from "@/lib/icons";
import { formatCurrency } from "@/lib/format";

export interface ConversionDonutChartProps {
  className?: string;
  collapsible?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const ConversionDonutChart: React.FC<ConversionDonutChartProps> = ({
  className,
  collapsible = false,
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const data = CATEGORY_DISTRIBUTION;
  const totalValue = data.reduce((acc, curr) => acc + curr.value, 0);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-surface border border-line p-3 rounded-xl shadow-lg">
          <p className="text-xs font-semibold text-fg flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            {item.name}
          </p>
          <div className="mt-1 text-xs text-fg-muted flex justify-between gap-4">
            <span>Tutar:</span>
            <span className="font-bold text-fg ">{formatCurrency(item.value)}</span>
          </div>
          <div className="text-xs text-fg-muted flex justify-between gap-4">
            <span>Oran:</span>
            <span className="font-bold text-blue-600 dark:text-blue-400">%{item.percentage}</span>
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
      >
        <div>
          <CardTitle className="flex items-center gap-2">
            <PieIcon className="w-5 h-5 text-indigo-500" />
            Kategori Dağılımı
          </CardTitle>
          <CardDescription>Gelirin servis gruplarına kırılımı</CardDescription>
        </div>
      </CardHeader>

      <CardContent isCollapsed={isCollapsed}>
        <div className="relative h-[200px] w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip content={<CustomTooltip />} />
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={82}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Centered Total Label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
            <span className="text-[11px] font-medium text-fg-subtle uppercase tracking-wider">
              Toplam
            </span>
            <span className="text-sm font-extrabold text-fg ">
              {formatCurrency(totalValue)}
            </span>
          </div>
        </div>

        {/* Custom Legend / List */}
        <div className="mt-4 space-y-2.5">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-fg font-medium truncate max-w-[140px]">
                  {item.name}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-fg ">{formatCurrency(item.value)}</span>
                <span className="text-fg-subtle w-8 text-right font-medium">%{item.percentage}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
