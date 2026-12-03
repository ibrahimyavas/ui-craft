// Ported from MyUILibrary (PerformanceMetrics) onto kit tokens.
import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ServerMetric } from "@/components/dashboard/_shared/dashboard.types";
import { SERVER_METRICS } from "@/components/dashboard/_shared/dashboard.data";
import { Server } from "@/lib/icons";

export interface PerformanceMetricsProps {
  className?: string;
  metrics?: ServerMetric[];
  collapsible?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const PerformanceMetrics: React.FC<PerformanceMetricsProps> = ({
  className,
  metrics = SERVER_METRICS,
  collapsible = false,
  isCollapsed = false,
  onToggleCollapse,
}) => {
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
            <Server className="w-5 h-5 text-purple-500" />
            Sistem Sağlığı
          </CardTitle>
          <CardDescription>Sunucu ve kaynak yükleri</CardDescription>
        </div>
      </CardHeader>

      <CardContent isCollapsed={isCollapsed} className="space-y-4">
        {metrics.map((m) => {
          const isWarning = m.value >= m.threshold;
          return (
            <div key={m.id} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-fg ">
                  {m.name}
                </span>
                <span className="font-bold text-fg ">
                  {m.value}{m.unit}
                </span>
              </div>
              <Progress
                value={m.value}
                size="sm"
                tone={isWarning ? 'yellow' : 'default'}
              />
            </div>
          );
        })}

        <div className="pt-2 border-t border-line flex items-center justify-between text-xs text-fg-muted">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Tüm Servisler Aktif
          </span>
          <span className="font-medium text-fg ">Uptime: %99.98</span>
        </div>
      </CardContent>
    </Card>
  );
};
