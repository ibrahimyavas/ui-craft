// Ported from MyUILibrary (QuickActions) onto kit tokens.
import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useKitConfig } from "@/lib/kit-config";
import {
  UserPlus,
  PlusCircle,
  Download,
  CreditCard,
  Sparkles,
} from "@/lib/icons";

export interface QuickActionsProps {
  className?: string;
  onActionClick?: (actionKey: string) => void;
  collapsible?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  className,
  onActionClick,
  collapsible = false,
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const { getBorderRadiusClass } = useKitConfig();
  const radiusClass = getBorderRadiusClass('button');

  const actions = [
    {
      id: 'new-invoice',
      title: 'Yeni Fatura / Sipariş',
      desc: 'Hızlı sipariş veya fatura taslağı oluştur',
      icon: <PlusCircle className="w-5 h-5 text-blue-500" />,
      color: 'hover:border-blue-300 dark:hover:border-blue-800',
    },
    {
      id: 'invite-user',
      title: 'Kullanıcı Davet Et',
      desc: 'Ekibe yeni geliştirici veya yönetici ekle',
      icon: <UserPlus className="w-5 h-5 text-emerald-500" />,
      color: 'hover:border-emerald-300 dark:hover:border-emerald-800',
    },
    {
      id: 'export-report',
      title: 'Dönem Raporu Al',
      desc: 'PDF veya Excel formatında dışa aktar',
      icon: <Download className="w-5 h-5 text-purple-500" />,
      color: 'hover:border-purple-300 dark:hover:border-purple-800',
    },
    {
      id: 'send-payment-link',
      title: 'Ödeme Linki Gönder',
      desc: 'Müşteriye SMS/Email ile anlık link yolla',
      icon: <CreditCard className="w-5 h-5 text-amber-500" />,
      color: 'hover:border-amber-300 dark:hover:border-amber-800',
    },
  ];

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
            <Sparkles className="w-5 h-5 text-blue-500" />
            Hızlı Aksiyonlar & Kısayollar
          </CardTitle>
          <CardDescription>Sık kullanılan işlemler ve yönetim kısayolları</CardDescription>
        </div>
      </CardHeader>

      <CardContent isCollapsed={isCollapsed} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {actions.map((act) => (
          <button
            key={act.id}
            onClick={() => onActionClick ? onActionClick(act.id) : alert(`"${act.title}" aksiyonu tetiklendi.`)}
            className={`flex items-start gap-3.5 p-3.5 border border-line/70 bg-surface/50 text-left transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 ${radiusClass} ${act.color}`}
          >
            <div className={`p-2 bg-canvas-subtle shrink-0 ${radiusClass}`}>
              {act.icon}
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-semibold text-fg ">
                {act.title}
              </h4>
              <p className="text-xs text-fg-muted mt-0.5">
                {act.desc}
              </p>
            </div>
          </button>
        ))}
      </CardContent>
    </Card>
  );
};
