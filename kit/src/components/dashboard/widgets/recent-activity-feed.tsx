// Ported from MyUILibrary (ActivityFeed) onto kit tokens.
import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActivityItem, ActivityType } from "@/components/dashboard/_shared/dashboard.types";
import { ACTIVITY_FEED } from "@/components/dashboard/_shared/dashboard.data";
import {
  DollarSign,
  UserPlus,
  Server,
  ShieldCheck,
  RotateCcw,
  Clock,
  Zap,
} from "@/lib/icons";
import { cn } from "@/lib/utils";

export interface ActivityFeedProps {
  className?: string;
  items?: ActivityItem[];
  maxItems?: number;
  collapsible?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const ActivityFeed: React.FC<ActivityFeedProps> = ({
  className,
  items = ACTIVITY_FEED,
  maxItems = 5,
  collapsible = false,
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const displayItems = items.slice(0, maxItems);

  const getActivityIcon = (type: ActivityType) => {
    switch (type) {
      case 'sale':
        return {
          icon: <DollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          bg: 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200/60 dark:border-emerald-800/60',
        };
      case 'user':
        return {
          icon: <UserPlus className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
          bg: 'bg-blue-50 dark:bg-blue-950/50 border-blue-200/60 dark:border-blue-800/60',
        };
      case 'system':
        return {
          icon: <Server className="w-4 h-4 text-purple-600 dark:text-purple-400" />,
          bg: 'bg-purple-50 dark:bg-purple-950/50 border-purple-200/60 dark:border-purple-800/60',
        };
      case 'security':
        return {
          icon: <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
          bg: 'bg-amber-50 dark:bg-amber-950/50 border-amber-200/60 dark:border-amber-800/60',
        };
      case 'refund':
        return {
          icon: <RotateCcw className="w-4 h-4 text-rose-600 dark:text-rose-400" />,
          bg: 'bg-rose-50 dark:bg-rose-950/50 border-rose-200/60 dark:border-rose-800/60',
        };
      default:
        return {
          icon: <Zap className="w-4 h-4 text-fg-body" />,
          bg: 'bg-canvas-subtle border-line ',
        };
    }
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
            <Zap className="w-5 h-5 text-amber-500" />
            Canlı İşlem Akışı
          </CardTitle>
          <CardDescription>Gerçek zamanlı olaylar</CardDescription>
        </div>
      </CardHeader>

      <CardContent isCollapsed={isCollapsed} className="space-y-6 relative">
        <div className="absolute left-[39px] top-6 bottom-6 w-[2px] bg-canvas-subtle pointer-events-none" />

        {displayItems.map((item) => {
          const { icon, bg } = getActivityIcon(item.type);
          return (
            <div key={item.id} className="relative flex items-start gap-4 group">
              <div
                className={cn(
                  'w-8 h-8 rounded-full border flex items-center justify-center shrink-0 z-10 bg-surface transition-transform group-hover:scale-110 shadow-sm',
                  bg
                )}
              >
                {icon}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs sm:text-sm font-semibold text-fg truncate">
                    {item.title}
                  </h4>
                  <span className="text-[11px] text-fg-subtle whitespace-nowrap flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.timestamp}
                  </span>
                </div>
                <p className="text-xs text-fg-muted mt-0.5">
                  {item.description}
                </p>

                {item.metadata && (
                  <span className="inline-block mt-2 text-[10px] font-bold px-2 py-0.5 bg-canvas-subtle text-fg-body rounded">
                    {item.metadata}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};
