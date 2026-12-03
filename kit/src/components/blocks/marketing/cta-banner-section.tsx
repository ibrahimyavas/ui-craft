// Ported from MyUILibrary (CtaBannerSection) onto kit tokens.
import * as React from "react";
import { Button } from "@/components/ui/button";
import { useKitConfig } from "@/lib/kit-config";
import { ArrowRight, Sparkles } from "@/lib/icons";

export const CtaBannerSection: React.FC = () => {
  const { getBorderRadiusClass } = useKitConfig();
  const radiusClass = getBorderRadiusClass('card');

  return (
    <section className="py-12 max-w-7xl mx-auto px-4">
      <div
        className={`relative overflow-hidden p-8 sm:p-14 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-2xl text-center space-y-6 ${radiusClass}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-surface/20 via-transparent to-transparent pointer-events-none" />

        <div className="relative space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface/15 border border-surface/20 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Hemen Bugün Başlayın</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Yazılım Geliştirme Sürecinizi Dönüştürmeye Hazır mısınız?
          </h2>

          <p className="text-xs sm:text-base text-blue-100 max-w-xl mx-auto">
            14 günlük ücretsiz deneme sürümünü başlatın veya ekibiniz için özel bir sunum planlayın.
          </p>
        </div>

        <div className="relative flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button
            size="lg"
            variant="soft"
            className="bg-surface text-blue-700 hover:bg-blue-50 font-bold px-8 shadow-lg"
            onClick={() => alert('Hesap oluşturma başlatıldı.')}
          >
            Hemen Ücretsiz Başlayın <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-surface/40 text-white hover:bg-surface/10"
            onClick={() => alert('Satış ekibiyle iletişim kuruluyor...')}
          >
            Satış Ekibine Ulaşın
          </Button>
        </div>
      </div>
    </section>
  );
};

