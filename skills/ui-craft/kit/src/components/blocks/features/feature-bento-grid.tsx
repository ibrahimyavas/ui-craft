// Ported from MyUILibrary (FeatureBentoGrid) onto kit tokens.
import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { useKitConfig } from "@/lib/kit-config";
import { BENTO_FEATURES } from "@/components/blocks/_shared/homepage.data";
import {
  Activity,
  ShieldCheck,
  Sparkles,
  Cpu,
  ArrowUpRight } from "@/lib/icons";

export const FeatureBentoGrid: React.FC = () => {
  const { getBorderRadiusClass, contrastMode } = useKitConfig();
  const radiusClass = getBorderRadiusClass('card');

  const getIcon = (name: string) => {
    switch (name) {
      case 'Activity': return <Activity className="w-5 h-5 text-blue-500" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-emerald-500" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-purple-500" />;
      case 'Cpu': default: return <Cpu className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <section className="py-12 lg:py-20 max-w-7xl mx-auto px-4 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <Badge tone="accent" size="sm" casing="normal">
          Özellikler & Güçlü Altyapı
        </Badge>
        <h2 className="text-2xl sm:text-4xl font-black text-fg tracking-tight">
          Modern Web Standartlarında <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Bento Panel</span> Mimarisi
        </h2>
        <p className="text-sm sm:text-base text-fg-body ">
          Uygulamanızın her ihtiyacını karşılayan yüksek performanslı ve modüler yapı taşları.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BENTO_FEATURES.map((item) => (
          <div
            key={item.id}
            className={`p-6 sm:p-8 bg-surface border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${radiusClass} ${
              item.colSpan === 'col-span-2' ? 'md:col-span-2' : 'md:col-span-1'
            } ${
              contrastMode === 'high'
                ? 'border-2 border-slate-900 bg-surface text-fg '
                : 'border-line/80 '
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-2xl bg-canvas-subtle border border-line/50 shadow-xs">
                {getIcon(item.iconName)}
              </div>
              {item.badge && <Badge tone="accent" size="sm" casing="normal">{item.badge}</Badge>}
            </div>

            <h3 className="text-base sm:text-lg font-bold text-fg mb-2 flex items-center justify-between">
              <span>{item.title}</span>
              <ArrowUpRight className="w-4 h-4 text-fg-subtle opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>

            <p className="text-xs sm:text-sm text-fg-muted leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

