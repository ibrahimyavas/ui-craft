// Ported from MyUILibrary (HeroSection) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useKitConfig } from "@/lib/kit-config";
import { HomepageHeroStyle } from "@/components/blocks/_shared/homepage.types";
import {
  Sparkles,
  ArrowRight,
  Play,
  CheckCircle2,
  Terminal,
  Copy,
  Check,
  TrendingUp,
  ShieldCheck,
  Zap,
  ShoppingBag } from "@/lib/icons";

export interface HeroSectionProps {
  style?: HomepageHeroStyle;
  onGetStarted?: () => void;
  onWatchDemo?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  style = 'saas-centered',
  onGetStarted,
  onWatchDemo,
}) => {
  const { getBorderRadiusClass, contrastMode: _contrastMode } = useKitConfig();
  const [copiedCmd, setCopiedCmd] = useState(false);

  const radiusClass = getBorderRadiusClass('card');

  const copyNpmCmd = () => {
    navigator.clipboard.writeText('npx create-every-ui-app@latest my-platform');
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/20 to-purple-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* ========================================================================= */}
      {/* 1. SAAS CENTERED HERO (MERKEZİ MOCKUP'LI SAAS DÜZENİ) */}
      {/* ========================================================================= */}
      {style === 'saas-centered' && (
        <div className="max-w-5xl mx-auto text-center space-y-8 px-4">
          {/* Top Pill Announcement */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/80 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800 text-xs font-semibold text-blue-700 dark:text-blue-300 shadow-sm animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>Yeni Nesil Modüler UI Mimarisi v2.0 Yayında</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>

          {/* Main Title */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-fg tracking-tight leading-[1.15]">
              Yazılımınızı <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">Müstakil UI Modülleriyle</span> Işık Hızında İnşa Edin
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-fg-body max-w-2xl mx-auto leading-relaxed">
              Dashboard, gelişmiş arama, dökülen filtre menüleri ve özelleştirilebilir bileşenlerle projenizi sıfırdan haftalarca değil, saatler içinde canlıya alın.
            </p>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              size="lg"
              variant="gradient"
              onClick={onGetStarted || (() => alert('Ücretsiz deneme başlatıldı!'))}
              className="shadow-lg shadow-blue-500/25 px-8"
            >
              Hemen Ücretsiz Başlayın
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={onWatchDemo || (() => alert('Demo videosu oynatılıyor...'))}
              className="bg-surface/80 backdrop-blur"
            >
              <Play className="w-4 h-4 mr-2 text-blue-500 fill-blue-500" />
              Canlı Demoyu İzle
            </Button>
          </div>

          {/* Feature Highlights Ticker */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs font-semibold text-fg-muted ">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Kredi Kartı Gerekmez
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 14 Gün Tam Erişim
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Bağımsız Temiz Kod
            </span>
          </div>

          {/* Interactive Hero Preview Mockup Frame */}
          <div className="pt-6">
            <div className={`p-2 bg-gradient-to-b from-line/60 to-slate-300/40 border border-line-strong/80 shadow-2xl ${radiusClass}`}>
              <div className="bg-surface p-4 sm:p-6 rounded-xl border border-line/60 space-y-4">
                {/* Mockup Header Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-line ">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500" />
                    <span className="w-3 h-3 rounded-full bg-amber-500" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-xs text-fg-subtle font-mono ml-2">app.everyui.com/analytics</span>
                  </div>
                  <Badge tone="accent" size="sm" casing="normal">Canlı Sistem</Badge>
                </div>

                {/* Mockup Mini Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                  <div className="p-4 rounded-xl bg-surface-muted border border-line/60 ">
                    <span className="text-[11px] text-fg-subtle">Aylık Toplam Ciro</span>
                    <h3 className="text-xl font-bold text-fg mt-1">₺1,842,900</h3>
                    <span className="text-xs text-emerald-500 font-semibold flex items-center gap-1 mt-1">
                      <TrendingUp className="w-3 h-3" /> +24.8% bu ay
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-surface-muted border border-line/60 ">
                    <span className="text-[11px] text-fg-subtle">Aktif Müşteri Sayısı</span>
                    <h3 className="text-xl font-bold text-fg mt-1">14,280</h3>
                    <span className="text-xs text-blue-500 font-semibold flex items-center gap-1 mt-1">
                      <Zap className="w-3 h-3" /> +340 yeni kullanıcı
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-surface-muted border border-line/60 ">
                    <span className="text-[11px] text-fg-subtle">Sistem Uptime Oranı</span>
                    <h3 className="text-xl font-bold text-fg mt-1">%99.98</h3>
                    <span className="text-xs text-emerald-500 font-semibold flex items-center gap-1 mt-1">
                      <ShieldCheck className="w-3 h-3" /> Kesintisiz Altyapı
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. SPLIT PRODUCT HERO (2-SÜTUNLU GÖRSEL & METİN DÜZENİ) */}
      {/* ========================================================================= */}
      {style === 'split-product' && (
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Text & CTA */}
          <div className="lg:col-span-7 space-y-6">
            <Badge tone="accent" size="sm" casing="normal">
              Kurumsal & B2B Çözümler
            </Badge>
            <h1 className="text-3xl sm:text-5xl font-black text-fg tracking-tight leading-tight">
              Tüm Operasyonunuzu <span className="text-blue-600">Tek Ekranda</span> Yönetin ve Büyütün
            </h1>
            <p className="text-base text-fg-body leading-relaxed">
              Özelleştirilebilir gösterge panelleri, akıllı arama ve anında filtrelenebilir dökülen menülerle iş akışınızı hızlandırın.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Çoktan seçmeli ve tek seçimli dökülen menüler',
                'Kaybolan veya sabit kalan dinamik üst ada menü',
                'Düşük ve yüksek renk kontrastı ile tam erişilebilirlik',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-fg ">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-4">
              <Button size="lg" variant="primary" onClick={onGetStarted}>
                Ücretsiz Keşfedin <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
              <Button size="lg" variant="outline" onClick={onWatchDemo}>
                Demoyu İncele
              </Button>
            </div>
          </div>

          {/* Right: Live Interactive Card Stage */}
          <div className="lg:col-span-5">
            <div className={`p-6 bg-gradient-to-br from-blue-600/10 via-indigo-600/10 to-purple-600/10 border border-blue-200/80 dark:border-blue-900/60 shadow-xl ${radiusClass} space-y-4`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-fg ">Operasyonel Durum</span>
                <Badge tone="green" size="sm" casing="normal">Canlı</Badge>
              </div>
              <div className="p-4 bg-surface rounded-xl border border-line shadow-sm space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-fg-muted">Günlük Tamamlanan Sipariş</span>
                  <span className="font-bold text-fg ">428 Adet</span>
                </div>
                <div className="w-full bg-canvas-subtle h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full w-4/5 rounded-full" />
                </div>
                <p className="text-[11px] text-fg-subtle">Hedeflenen kotanın %82'sine ulaşıldı.</p>
              </div>

              <div className="p-4 bg-surface rounded-xl border border-line shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-xs text-fg-muted">Ortalama Yanıt Süresi</span>
                  <p className="text-base font-bold text-emerald-600">42 milisaniye</p>
                </div>
                <ShieldCheck className="w-8 h-8 text-blue-500" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. DEVELOPER CODE HERO (KOD ODAKLI GELİŞTİRİCİ DÜZENİ) */}
      {/* ========================================================================= */}
      {style === 'developer-code' && (
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Badge tone="violet" size="sm" casing="normal">
              <Terminal className="w-3.5 h-3.5 mr-1" /> Geliştirici & API Odaklı
            </Badge>
            <h1 className="text-3xl sm:text-5xl font-black text-fg tracking-tight leading-tight">
              TypeScript & Tailwind ile <span className="text-purple-600">Sıfır Bağımlılık</span>
            </h1>
            <p className="text-base text-fg-body leading-relaxed">
              Her modül kendi klasöründe izole kodlandı. CLI ile tek komutla projenize ekleyin, dilediğiniz gibi genişletin.
            </p>

            <div className="flex items-center gap-3">
              <div className="flex-1 flex items-center justify-between p-3 bg-inverse text-slate-100 rounded-xl border border-slate-800 font-mono text-xs">
                <span className="text-emerald-400">$ npx create-every-ui-app@latest</span>
                <button
                  onClick={copyNpmCmd}
                  className="p-1 rounded text-fg-subtle hover:text-white hover:bg-inverse"
                >
                  {copiedCmd ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <Button variant="primary" onClick={onGetStarted}>
                Dokümanları Aç
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className={`p-4 bg-inverse text-slate-100 border border-slate-800 shadow-2xl ${radiusClass} font-mono text-xs space-y-2`}>
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-fg-muted">
                <span>App.tsx</span>
                <span>TypeScript</span>
              </div>
              <pre className="text-emerald-400 overflow-x-auto p-2 leading-relaxed">
                <code>{`import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { SearchFilterBar } from "@/components/elements/search/search-filter-bar";

export default function App() {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <SearchFilterBar defaultPlacement="top-center" />
      <DashboardShell title="Overview" nav={nav} user={user}>…</DashboardShell>
    </div>
  );
}`}</code>
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. E-COMMERCE SHOWCASE HERO (E-TİCARET VİTRİN DÜZENİ) */}
      {/* ========================================================================= */}
      {style === 'ecommerce-showcase' && (
        <div className="max-w-6xl mx-auto px-4 text-center space-y-6">
          <Badge tone="red" size="sm" casing="normal">
            🔥 Sezonluk %30 İndirim Kampanyası
          </Badge>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-fg tracking-tight">
            Premium Dijital Ürünler & Yazılım Lisansları
          </h1>
          <p className="text-sm sm:text-base text-fg-body max-w-xl mx-auto">
            Girişiminiz ve projeleriniz için en çok tercih edilen yazılım ve altyapı paketlerini inceleyin.
          </p>

          <div className="flex justify-center gap-3">
            <Button size="lg" variant="gradient" onClick={onGetStarted}>
              <ShoppingBag className="w-4 h-4 mr-2" /> Vitrine Göz At
            </Button>
            <Button size="lg" variant="outline" onClick={onWatchDemo}>
              Fırsatları İncele
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};

