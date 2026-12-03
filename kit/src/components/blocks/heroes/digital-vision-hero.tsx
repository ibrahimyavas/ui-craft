// Ported from MyUILibrary (DigitalVisionHero) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Sparkles, ArrowRight } from "@/lib/icons";
import { useKitConfig } from "@/lib/kit-config";

export interface DigitalVisionHeroProps {
  badgeText?: string;
  headlineLine1?: string;
  headlineLine2?: string;
  gradientWord1?: string;
  gradientWord2?: string;
  gradientWord3?: string;
  subtitle?: string;
  onExplore?: () => void;
  className?: string;
}

export const DigitalVisionHero: React.FC<DigitalVisionHeroProps> = ({
  badgeText = 'Design Collective',
  headlineLine1 = 'Elevate Your',
  headlineLine2 = 'Digital Vision',
  gradientWord1 = 'Crafting',
  gradientWord2 = 'Exceptional',
  gradientWord3 = 'Websites',
  subtitle = 'Crafting exceptional digital experiences through innovative design and cutting-edge technology.',
  onExplore,
  className = '',
}) => {
  const [isGlowActive, setIsGlowActive] = useState(true);
  const { getBorderRadiusClass: _getBorderRadiusClass } = useKitConfig();

  return (
    <section
      className={`relative min-h-[580px] lg:min-h-[640px] w-full rounded-3xl overflow-hidden bg-[#06080D] text-white flex flex-col items-center justify-center p-6 sm:p-12 text-center select-none shadow-2xl border border-slate-800/80 ${className}`}
    >
      {/* ========================================================================= */}
      {/* 1. FLOATING AMBIENT GLASS PILLS & NEON GLOW BACKGROUND */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Central Radial Vignette */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[500px] bg-gradient-to-tr from-indigo-900/15 via-purple-900/15 to-rose-900/10 rounded-full blur-3xl" />

        {/* Ambient Floating Glass Pill 1 (Top Left) */}
        <div
          className="absolute -top-12 -left-12 w-64 sm:w-80 h-28 rounded-full border border-surface/[0.07] bg-surface/[0.02] backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] -rotate-12 animate-pulse"
          style={{ animationDuration: '6s' }}
        />

        {/* Ambient Floating Glass Pill 2 (Top Right) */}
        <div
          className="absolute top-16 -right-16 w-56 sm:w-72 h-24 rounded-full border border-surface/[0.06] bg-surface/[0.015] backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] rotate-45"
        />

        {/* Ambient Floating Glass Pill 3 (Bottom Left) */}
        <div
          className="absolute bottom-12 -left-10 w-72 sm:w-96 h-32 rounded-full border border-surface/[0.05] bg-surface/[0.01] backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] rotate-12"
        />

        {/* Ambient Floating Glass Pill 4 (Bottom Right) */}
        <div
          className="absolute -bottom-16 right-8 w-64 sm:w-80 h-28 rounded-full border border-surface/[0.07] bg-surface/[0.02] backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] -rotate-6"
        />

        {/* Subtle Grid Lines Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      {/* ========================================================================= */}
      {/* 2. HERO CONTENT LAYER */}
      {/* ========================================================================= */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center space-y-6 sm:space-y-8 animate-fade-in">
        {/* Top Pill Badge with Pulsing Pink Dot */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-surface/10 bg-surface/[0.04] backdrop-blur-xl shadow-lg hover:border-surface/20 transition-all cursor-default">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
          </span>
          <span className="text-xs font-semibold tracking-wide text-fg-subtle font-sans">
            {badgeText}
          </span>
        </div>

        {/* Massive Elevated Kinetic Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.08] sm:leading-[1.05] text-white">
          <span className="block text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
            {headlineLine1}
          </span>
          <span className="block text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
            {headlineLine2}
          </span>

          {/* Electric Lavender Gradient */}
          <span className="block bg-gradient-to-r from-blue-300 via-indigo-200 to-purple-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(165,180,252,0.35)]">
            {gradientWord1}
          </span>

          {/* Iridescent Sunset Peach-Rose Gradient */}
          <span className="block bg-gradient-to-r from-indigo-200 via-pink-300 to-rose-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(244,114,182,0.35)]">
            {gradientWord2}
          </span>

          {/* Glowing Coral Rose Gradient */}
          <span className="block bg-gradient-to-r from-pink-300 via-rose-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(251,113,133,0.35)]">
            {gradientWord3}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-fg-subtle max-w-xl mx-auto leading-relaxed font-normal">
          {subtitle}
        </p>

        {/* Interactive CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={onExplore}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-fg bg-surface hover:bg-canvas-subtle transition-all shadow-lg hover:shadow-white/20 hover:scale-105 active:scale-95"
          >
            <span>Koleksiyonu İncele</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setIsGlowActive(!isGlowActive)}
            className="flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold text-white bg-surface/10 hover:bg-surface/15 border border-surface/15 backdrop-blur-xl transition-all hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>{isGlowActive ? 'Işıltı Efekti Açık' : 'Işıltı Efekti Kapalı'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

