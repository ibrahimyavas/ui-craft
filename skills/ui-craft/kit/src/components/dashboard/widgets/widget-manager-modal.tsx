// Ported from MyUILibrary (WidgetManagerModal) onto kit tokens.
import * as React from "react";
import { Modal } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { DashboardWidgetsVisibility } from "@/components/dashboard/_shared/dashboard.types";
import {
  TrendingUp,
  PieChart,
  ShoppingBag,
  Zap,
  Server,
  Sparkles,
  LayoutGrid,
  CheckCircle2,
} from "@/lib/icons";

export interface WidgetManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  visibility: DashboardWidgetsVisibility;
  onChangeVisibility: (newVis: DashboardWidgetsVisibility) => void;
}

export const WidgetManagerModal: React.FC<WidgetManagerModalProps> = ({
  isOpen,
  onClose,
  visibility,
  onChangeVisibility,
}) => {
  const toggle = (key: keyof DashboardWidgetsVisibility) => {
    onChangeVisibility({
      ...visibility,
      [key]: !visibility[key],
    });
  };

  const widgetList: {
    key: keyof DashboardWidgetsVisibility;
    title: string;
    description: string;
    icon: React.ReactNode;
  }[] = [
    {
      key: 'kpiCards',
      title: 'KPI & Özet Metrik Kartları',
      description: 'Toplam Gelir, Aktif Kullanıcı, Sipariş ve Dönüşüm oranı kartları',
      icon: <LayoutGrid className="w-5 h-5 text-blue-500" />,
    },
    {
      key: 'revenueChart',
      title: 'Finansal Gelir & Kâr Grafiği',
      description: 'Zaman filtreli interaktif alan ve sütun trend grafiği',
      icon: <TrendingUp className="w-5 h-5 text-emerald-500" />,
    },
    {
      key: 'categoryDonut',
      title: 'Kategori Dağılım Grafiği (Donut)',
      description: 'Servis ve ürün gruplarına göre gelir pasta grafiği',
      icon: <PieChart className="w-5 h-5 text-indigo-500" />,
    },
    {
      key: 'recentOrders',
      title: 'Son Siparişler & Veri Tablosu',
      description: 'Arama, filtreleme ve işlem butonlu sipariş tablosu',
      icon: <ShoppingBag className="w-5 h-5 text-amber-500" />,
    },
    {
      key: 'activityFeed',
      title: 'Canlı İşlem & Bildirim Akışı',
      description: 'Zaman damgalı gerçek zamanlı aktivite zaman çizelgesi',
      icon: <Zap className="w-5 h-5 text-purple-500" />,
    },
    {
      key: 'serverMetrics',
      title: 'Altyapı & Sunucu Sağlığı',
      description: 'CPU, RAM, depolama ve API yanıt süreleri',
      icon: <Server className="w-5 h-5 text-sky-500" />,
    },
    {
      key: 'quickActions',
      title: 'Hızlı Aksiyon & Kısayollar',
      description: 'Hızlı işlem tetikleme paneli',
      icon: <Sparkles className="w-5 h-5 text-rose-500" />,
    },
  ];

  const enableAll = () => {
    onChangeVisibility({
      kpiCards: true,
      revenueChart: true,
      categoryDonut: true,
      recentOrders: true,
      activityFeed: true,
      serverMetrics: true,
      quickActions: true,
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Dashboard Bileşenlerini Yönet (Seçmeli Modül Yapısı)"
      description="Dashboard ekranında görünmesini istediğiniz modülleri ve widgetları seçin"
      size="lg"
      footer={
        <div className="flex items-center justify-between w-full">
          <Button variant="ghost" size="sm" onClick={enableAll}>
            Tümünü Aktif Et
          </Button>
          <Button variant="primary" size="sm" onClick={onClose}>
            <CheckCircle2 className="w-4 h-4 mr-1.5" />
            Değişiklikleri Kaydet
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {widgetList.map((item) => (
          <div
            key={item.key}
            className="flex items-center justify-between p-3.5 rounded-xl border border-line bg-surface-muted/50 hover:bg-surface-muted transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-surface shadow-sm border border-line/50 ">
                {item.icon}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-fg ">
                  {item.title}
                </h4>
                <p className="text-xs text-fg-muted ">
                  {item.description}
                </p>
              </div>
            </div>
            <Switch
              checked={visibility[item.key]}
              onChange={() => toggle(item.key)}
            />
          </div>
        ))}
      </div>
    </Modal>
  );
};
