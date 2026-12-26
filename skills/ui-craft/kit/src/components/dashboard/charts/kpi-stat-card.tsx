// Ported from MyUILibrary (StatCard) onto kit tokens.
import * as React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  DollarSign,
  Users,
  ShoppingBag,
  CreditCard,
  Activity,
  ArrowUpRight,
} from "@/lib/icons";
import { KPIItem } from "@/components/dashboard/_shared/dashboard.types";

const iconMap: Record<string, React.ReactNode> = {
  DollarSign: <DollarSign className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
  ShoppingBag: <ShoppingBag className="w-5 h-5" />,
  CreditCard: <CreditCard className="w-5 h-5" />,
  TrendingUp: <TrendingUp className="w-5 h-5" />,
  Activity: <Activity className="w-5 h-5" />,
};

export interface StatCardProps {
  data: KPIItem;
  className?: string;
  onCardClick?: (kpi: KPIItem) => void;
  showSparkline?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({
  data,
  className,
  onCardClick,
  showSparkline = true,
}) => {
  const isPositive = data.change > 0;
  const isNegative = data.change < 0;

  // Generate SVG path for mini sparkline
  const sparkPoints = data.sparklineData;
  const min = Math.min(...sparkPoints);
  const max = Math.max(...sparkPoints);
  const range = max - min || 1;
  const height = 36;
  const width = 90;

  const pointsString = sparkPoints
    .map((val, idx) => {
      const x = (idx / (sparkPoints.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 8) - 4;
      return `${x},${y}`;
    })
    .join(' ');

  const colorStyles = {
    blue: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border-blue-100 dark:border-blue-900/50',
    emerald: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-900/50',
    violet: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/40 border-violet-100 dark:border-violet-900/50',
    amber: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/50',
    rose: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border-rose-100 dark:border-rose-900/50',
  };

  const cardColor = data.color || 'blue';

  return (
    <Card
      interactive
      onClick={() => onCardClick?.(data)}
      className={cn(
        'group cursor-pointer relative overflow-hidden transition-all duration-300 p-6',
        className
      )}
    >
      {/* Background soft gradient blob */}
      <div className="absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-br from-line/30 to-transparent rounded-full blur-2xl pointer-events-none transition-all group-hover:scale-150" />

      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-fg-muted tracking-wide uppercase">
          {data.title}
        </span>
        <div className={cn('p-2.5 rounded-xl border transition-transform duration-200 group-hover:scale-110', colorStyles[cardColor])}>
          {iconMap[data.iconName] || <Activity className="w-5 h-5" />}
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-2">
        <div>
          <div className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight">
            {data.value}
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Badge
              size="sm"
              tone={isPositive ? 'success' : isNegative ? 'danger' : 'neutral'}
             casing="normal">
              {isPositive && <TrendingUp className="w-3 h-3 mr-0.5" />}
              {isNegative && <TrendingDown className="w-3 h-3 mr-0.5" />}
              {!isPositive && !isNegative && <Minus className="w-3 h-3 mr-0.5" />}
              {Math.abs(data.change)}%
            </Badge>
            <span className="text-xs text-fg-subtle font-normal">
              {data.timeframeText}
            </span>
          </div>
        </div>

        {/* Sparkline Visual */}
        {showSparkline && (
          <div className="w-[90px] h-[36px] shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
            <svg width={width} height={height} className="overflow-visible">
              <polyline
                fill="none"
                stroke={isPositive ? '#10B981' : isNegative ? '#F43F5E' : '#64748B'}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={pointsString}
              />
            </svg>
          </div>
        )}
      </div>

      {/* Subtle indicator arrow on hover */}
      <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-fg-subtle ">
        <ArrowUpRight className="w-4 h-4" />
      </div>
    </Card>
  );
};
