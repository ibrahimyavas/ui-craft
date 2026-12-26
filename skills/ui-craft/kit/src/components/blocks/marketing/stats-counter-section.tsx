// Ported from MyUILibrary (StatsCounterSection) onto kit tokens.
import * as React from "react";
import { useKitConfig } from "@/lib/kit-config";

export const StatsCounterSection: React.FC = () => {
  const { getBorderRadiusClass, contrastMode } = useKitConfig();
  const radiusClass = getBorderRadiusClass('card');

  const stats = [
    { label: 'Aktif Kullanıcı', value: '450.000+', change: '%140 Büyüme', color: 'text-blue-600 dark:text-blue-400' },
    { label: 'İşlenen Günlük Olay', value: '2.5 Milyar', change: 'Milisaniyelik İşlem', color: 'text-indigo-600 dark:text-indigo-400' },
    { label: 'Sistem Uptime Oranı', value: '%99.99', change: 'Kesintisiz Hizmet', color: 'text-emerald-600 dark:text-emerald-400' },
    { label: 'Müşteri Memnuniyeti', value: '4.9 / 5', change: '5.000+ İnceleme', color: 'text-amber-500 dark:text-amber-400' },
  ];

  return (
    <section className="py-12 max-w-7xl mx-auto px-4">
      <div
        className={`p-8 bg-gradient-to-r from-blue-600/5 via-indigo-600/5 to-purple-600/5 border ${radiusClass} ${
          contrastMode === 'high'
            ? 'border-2 border-slate-900 bg-surface text-fg '
            : 'border-line/80 '
        }`}
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-line/60 ">
          {stats.map((item, idx) => (
            <div key={idx} className="space-y-1 pt-4 lg:pt-0 lg:px-4">
              <h3 className={`text-2xl sm:text-4xl font-black tracking-tight ${item.color}`}>
                {item.value}
              </h3>
              <p className="text-xs sm:text-sm font-bold text-fg ">
                {item.label}
              </p>
              <span className="text-[11px] text-fg-subtle block font-medium">
                {item.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

