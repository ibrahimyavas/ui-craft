// Ported from MyUILibrary (WarmHorizonHero) onto kit tokens.
import * as React from "react";

export interface WarmHorizonHeroProps {
  bannerText?: string;
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  onCtaClick?: () => void;
  className?: string;
}

export const WarmHorizonHero: React.FC<WarmHorizonHeroProps> = ({
  bannerText = 'New version of Template is out! Read more →',
  headline = 'Give your big idea the website it deserves',
  subheadline = 'Landing page template with React, Tailwind CSS that you can copy/paste into your project.',
  ctaText = 'Get started',
  onCtaClick,
  className = '',
}) => {
  return (
    <section
      className={`relative min-h-[640px] w-full rounded-3xl overflow-hidden bg-[#07090E] text-white flex flex-col items-center justify-center p-6 sm:p-12 text-center select-none shadow-2xl border border-slate-800/80 ${className}`}
    >
      {/* Background Starfield / Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle Warm Amber / Sunset Horizon Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] sm:w-[900px] h-[350px] bg-gradient-to-t from-amber-600/20 via-orange-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Top Banner Pill */}
      <div className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-700/80 bg-inverse/80 backdrop-blur-xl text-xs font-semibold text-fg-subtle hover:border-slate-600 transition-all cursor-pointer mb-6 shadow-md">
        <span>{bannerText}</span>
      </div>

      {/* Headline */}
      <h1 className="relative z-10 text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
        {headline}
      </h1>

      {/* Subheadline */}
      <p className="relative z-10 text-xs sm:text-sm text-fg-subtle max-w-lg mx-auto mt-4 leading-relaxed font-normal">
        {subheadline}
      </p>

      {/* CTA Button */}
      <div className="relative z-10 mt-6">
        <button
          onClick={onCtaClick}
          className="px-6 py-2.5 rounded-full bg-surface text-fg hover:bg-canvas-subtle text-xs font-bold transition-all shadow-xl hover:shadow-white/20 hover:scale-105 active:scale-95"
        >
          {ctaText}
        </button>
      </div>

      {/* ========================================================================= */}
      {/* WARM HORIZON GLOW & 3D DASHBOARD MOCKUP */}
      {/* ========================================================================= */}
      <div className="relative z-10 w-full max-w-3xl mt-12 pt-6">
        {/* Intense Amber Horizon Light Line */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4/5 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-80 shadow-[0_0_20px_rgba(251,191,36,0.8)]" />
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-amber-500/25 to-transparent blur-xl pointer-events-none" />

        {/* Dashboard Mockup Card */}
        <div className="bg-[#0B0F17] border border-slate-800/90 rounded-2xl p-4 sm:p-6 shadow-2xl text-left space-y-4">
          {/* Header row */}
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-amber-500 flex items-center justify-center text-fg font-black text-xs">
                C
              </div>
              <span className="text-xs font-bold text-white">CRM Studio</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-fg-subtle font-mono">
              <span className="px-2 py-0.5 rounded-md bg-inverse">Overview</span>
              <span className="px-2 py-0.5 rounded-md bg-inverse">Analytics</span>
            </div>
          </div>

          {/* 4 Mini KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-2.5 bg-[#0F1420] rounded-xl border border-slate-800/80">
              <span className="text-[10px] text-fg-subtle block">Total Customers</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-sm font-bold text-white font-mono">2,847</span>
                <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950/60 px-1 py-0.2 rounded">+12%</span>
              </div>
            </div>

            <div className="p-2.5 bg-[#0F1420] rounded-xl border border-slate-800/80">
              <span className="text-[10px] text-fg-subtle block">New Leads</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-sm font-bold text-white font-mono">127</span>
                <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950/60 px-1 py-0.2 rounded">+5%</span>
              </div>
            </div>

            <div className="p-2.5 bg-[#0F1420] rounded-xl border border-slate-800/80">
              <span className="text-[10px] text-fg-subtle block">Revenue</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-sm font-bold text-white font-mono">$847K</span>
                <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950/60 px-1 py-0.2 rounded">+18%</span>
              </div>
            </div>

            <div className="p-2.5 bg-[#0F1420] rounded-xl border border-slate-800/80">
              <span className="text-[10px] text-fg-subtle block">Conversion</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-sm font-bold text-white font-mono">24.3%</span>
                <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950/60 px-1 py-0.2 rounded">+3%</span>
              </div>
            </div>
          </div>

          {/* Revenue Chart & Donut Split */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="sm:col-span-2 p-3 bg-[#0F1420] rounded-xl border border-slate-800/80 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-fg-subtle">Revenue Overview</span>
                <span className="text-fg-muted font-mono text-[10px]">Last 6 months</span>
              </div>
              <div className="h-16 flex items-end gap-2 pt-2">
                {[35, 45, 60, 50, 75, 90, 85, 95].map((h, i) => (
                  <div key={i} className="flex-1 bg-inverse hover:bg-amber-500/80 rounded-t transition-colors" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>

            <div className="p-3 bg-[#0F1420] rounded-xl border border-slate-800/80 flex flex-col justify-between">
              <span className="text-[11px] font-bold text-fg-subtle">Deal Pipeline</span>
              <div className="flex items-center justify-center py-2">
                <div className="w-12 h-12 rounded-full border-4 border-amber-500 border-t-emerald-400 border-r-cyan-400" />
              </div>
              <span className="text-[10px] text-fg-subtle text-center font-mono">Negotiation (64%)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

