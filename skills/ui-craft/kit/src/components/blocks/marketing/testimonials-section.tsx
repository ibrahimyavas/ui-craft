// Ported from MyUILibrary (TestimonialsSection) onto kit tokens.
import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { useKitConfig } from "@/lib/kit-config";
import { TESTIMONIALS } from "@/components/blocks/_shared/homepage.data";
import { Star, Quote } from "@/lib/icons";

export const TestimonialsSection: React.FC = () => {
  const { getBorderRadiusClass, contrastMode } = useKitConfig();
  const radiusClass = getBorderRadiusClass('card');

  return (
    <section className="py-12 lg:py-20 max-w-7xl mx-auto px-4 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <Badge tone="accent" size="sm" casing="normal">
          Müşteri Deneyimleri
        </Badge>
        <h2 className="text-2xl sm:text-4xl font-black text-fg tracking-tight">
          Lider Ekipler Neden <span className="text-blue-600">Bizi Seçiyor?</span>
        </h2>
        <p className="text-sm sm:text-base text-fg-body ">
          Binlerce geliştirici ve ürün yöneticisinin gerçek kullanım yorumları.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((item) => (
          <div
            key={item.id}
            className={`p-6 bg-surface border flex flex-col justify-between transition-all duration-300 hover:shadow-lg ${radiusClass} ${
              contrastMode === 'high'
                ? 'border-2 border-slate-900 bg-surface text-fg '
                : 'border-line/80 '
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-blue-500/20" />
              </div>

              <p className="text-xs sm:text-sm text-fg-body leading-relaxed italic">
                "{item.content}"
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-line flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                {item.author.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <h4 className="text-xs font-bold text-fg ">
                  {item.author}
                </h4>
                <p className="text-[11px] text-fg-subtle">
                  {item.role} • {item.company}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

