// Ported from MyUILibrary (PricingSection) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useKitConfig } from "@/lib/kit-config";
import { PRICING_PLANS } from "@/components/blocks/_shared/homepage.data";
import { Check, Sparkles } from "@/lib/icons";

export const PricingSection: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  const { getBorderRadiusClass, contrastMode } = useKitConfig();

  const radiusClass = getBorderRadiusClass('card');

  return (
    <section className="py-12 lg:py-24 max-w-7xl mx-auto px-4 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge tone="accent" size="sm" casing="normal">
          Şeffaf Fiyatlandırma
        </Badge>
        <h2 className="text-2xl sm:text-4xl font-black text-fg tracking-tight">
          İhtiyacınıza Uygun <span className="text-blue-600">Esnek Planı</span> Seçin
        </h2>
        <p className="text-sm sm:text-base text-fg-body ">
          Gizli ücret yok, sözleşme zorunluluğu yok. Dilediğiniz zaman yükseltin veya iptal edin.
        </p>

        {/* Monthly vs Annual Toggle */}
        <div className="inline-flex items-center p-1 bg-canvas-subtle rounded-full border border-line mt-4">
          <button
            type="button"
            onClick={() => setIsAnnual(false)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              !isAnnual
                ? 'bg-surface text-fg shadow-xs'
                : 'text-fg-muted hover:text-fg '
            }`}
          >
            Aylık Ödeme
          </button>
          <button
            type="button"
            onClick={() => setIsAnnual(true)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              isAnnual
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-fg-muted hover:text-fg '
            }`}
          >
            <span>Yıllık Ödeme</span>
            <span className="px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-black">
              %20 İndirim
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {PRICING_PLANS.map((plan) => {
          const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
          return (
            <div
              key={plan.id}
              className={`p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${radiusClass} ${
                plan.isPopular
                  ? 'border-2 border-blue-500 bg-surface shadow-2xl ring-2 ring-blue-500/20 lg:-translate-y-2'
                  : contrastMode === 'high'
                  ? 'border-2 border-slate-900 bg-surface text-fg '
                  : 'border border-line/80 bg-surface shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-fg ">
                    {plan.name}
                  </h3>
                  {plan.badge && (
                    <Badge tone="accent" size="sm" className="font-bold" casing="normal">
                      <Sparkles className="w-3 h-3 mr-1" />
                      {plan.badge}
                    </Badge>
                  )}
                </div>

                <p className="text-xs text-fg-muted mb-6">
                  {plan.description}
                </p>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl sm:text-4xl font-black text-fg ">
                    ₺{price.toLocaleString('tr-TR')}
                  </span>
                  <span className="text-xs text-fg-subtle font-medium">/ ay</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-line ">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-fg-subtle block mb-2">
                    Dahil Olan Özellikler:
                  </span>
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs text-fg ">
                      <div className="w-4 h-4 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8">
                <Button
                  variant={plan.isPopular ? 'gradient' : plan.ctaVariant}
                  className="w-full"
                  onClick={() => alert(`"${plan.name}" planı seçildi.`)}
                >
                  {plan.ctaText}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

