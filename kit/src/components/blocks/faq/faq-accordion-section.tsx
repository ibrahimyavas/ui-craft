// Ported from MyUILibrary (FaqAccordionSection) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { useKitConfig } from "@/lib/kit-config";
import { FAQ_ITEMS } from "@/components/blocks/_shared/homepage.data";
import { ChevronDown } from "@/lib/icons";

export const FaqAccordionSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const { getBorderRadiusClass, contrastMode } = useKitConfig();
  const radiusClass = getBorderRadiusClass('card');

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-12 lg:py-20 max-w-4xl mx-auto px-4 space-y-10">
      <div className="text-center space-y-3">
        <Badge tone="accent" size="sm" casing="normal">
          Sıkça Sorulan Sorular
        </Badge>
        <h2 className="text-2xl sm:text-4xl font-black text-fg tracking-tight">
          Aklınıza Takılanları <span className="text-blue-600">Yanıtlayalım</span>
        </h2>
        <p className="text-sm text-fg-body ">
          Modüler mimari ve entegrasyon süreçleri hakkında en çok sorulan konular.
        </p>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`border transition-all overflow-hidden ${radiusClass} ${
                contrastMode === 'high'
                  ? 'border-2 border-slate-900 bg-surface text-fg '
                  : 'border-line/80 bg-surface '
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left font-bold text-xs sm:text-sm text-fg hover:bg-surface-muted transition-colors"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-fg-subtle shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-blue-600' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-fg-muted leading-relaxed border-t border-line pt-3 animate-slide-up">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

