// Ported from MyUILibrary (DashboardHeader) onto kit tokens.
// The old showcase's layout toggles (contrast, grouping, radius) now live in the theme studio.
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, SlidersHorizontal, Calendar, Layers } from "@/lib/icons";

export interface DashboardHeaderProps {
  userName?: string;
  title?: React.ReactNode;
  /** Short status chip, e.g. "Canlı Sistem". */
  status?: React.ReactNode;
  locale?: string;
  onOpenWidgetManager?: () => void;
  onOpenSettings?: () => void;
  onExport?: () => void;
  /** Extra buttons before the defaults. */
  actions?: React.ReactNode;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  userName = "Emre Bey",
  title = "Genel Bakış & Yönetim Paneli",
  status = "Canlı Sistem",
  locale = "tr-TR",
  onOpenWidgetManager,
  onOpenSettings,
  onExport,
  actions,
}) => {
  const currentDate = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(new Date());

  return (
    <div className="flex flex-col justify-between gap-4 border-b border-line/80 pb-6 md:flex-row md:items-center">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {status && (
            <Badge tone="accent" size="sm" dot pulse casing="normal">
              {status}
            </Badge>
          )}
          <span className="flex items-center gap-1 text-xs text-fg-subtle">
            <Calendar className="h-3.5 w-3.5" />
            {currentDate}
          </span>
        </div>
        <h1 className="mt-1.5 flex items-center gap-2 text-xl font-extrabold tracking-tight text-fg sm:text-2xl">{title}</h1>
        <p className="mt-1 text-xs text-fg-muted sm:text-sm">
          Hoş geldiniz, <span className="font-semibold text-fg">{userName}</span>. Şirketinizin gerçek zamanlı performans metrikleri aşağıdadır.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {actions}
        {onOpenSettings && (
          <Button size="xs" variant="outline" onClick={onOpenSettings} leftIcon={<SlidersHorizontal className="h-3.5 w-3.5" />}>
            Ayarlar
          </Button>
        )}
        {onOpenWidgetManager && (
          <Button size="xs" variant="outline" onClick={onOpenWidgetManager} leftIcon={<Layers className="h-3.5 w-3.5" />}>
            Widgetlar
          </Button>
        )}
        <Button size="xs" variant="primary" onClick={onExport} leftIcon={<Download className="h-3.5 w-3.5" />}>
          Rapor
        </Button>
      </div>
    </div>
  );
};
