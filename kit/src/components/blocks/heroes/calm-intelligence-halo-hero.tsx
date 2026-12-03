// Ported from MyUILibrary (CalmIntelligenceHaloHero) onto kit tokens.
import * as React from "react";
import { ArrowRight, Play } from "@/lib/icons";

export interface CalmIntelligenceHaloHeroProps {
  orbLabel?: string;
  headlineLine1?: string;
  headlineLine2?: string;
  description?: string;
  primaryBtnText?: string;
  secondaryBtnText?: string;
  footnoteText?: string;
  glowColor?: 'purple' | 'cyan' | 'emerald' | 'amber';
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  className?: string;
}

export const CalmIntelligenceHaloHero: React.FC<CalmIntelligenceHaloHeroProps> = ({
  orbLabel = 'Halo Intelligence',
  headlineLine1 = 'One calm intelligence',
  headlineLine2 = 'across every tool.',
  description = 'Halo reads context from mail, docs, and tickets — then quietly preps the next step so nobody chases status again.',
  primaryBtnText = 'Try Halo today',
  secondaryBtnText = 'Watch it work',
  footnoteText = 'Free for teams of five • No credit card required',
  glowColor = 'purple',
  onPrimaryClick,
  onSecondaryClick,
  className = '',
}) => {
  const glowStyles = {
    purple: 'from-purple-600/30 via-indigo-600/20 to-transparent',
    cyan: 'from-cyan-500/30 via-blue-600/20 to-transparent',
    emerald: 'from-emerald-500/30 via-teal-600/20 to-transparent',
    amber: 'from-amber-500/30 via-orange-600/20 to-transparent',
  };

  return (
    <section
      className={`relative w-full rounded-3xl bg-[#08080C] border border-surface/10 text-white overflow-hidden p-6 sm:p-14 lg:p-20 shadow-2xl flex flex-col items-center justify-center text-center select-none ${className}`}
    >
      {/* Top Left "NEW" Tag */}
      <div className="absolute top-4 left-4 z-20">
        <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 font-mono text-[10px] font-bold tracking-wider uppercase">
          NEW
        </span>
      </div>

      {/* Atmospheric Cosmos Nebula Glow in top right & center */}
      <div
        className={`absolute -top-24 right-0 w-[500px] h-[400px] bg-gradient-to-b ${glowStyles[glowColor]} blur-[100px] rounded-full pointer-events-none`}
      />
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-indigo-500/[0.07] blur-[80px] rounded-full pointer-events-none" />

      {/* 1. Concentric Glowing Halo Orb Component */}
      <div className="flex flex-col items-center gap-3 mb-6 relative">
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center">
          {/* Outer diffuse glow ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500/40 via-cyan-400/30 to-purple-400/40 blur-md animate-pulse" />
          {/* Concentric bg-surface/70 backdrop-blur-md rings */}
          <div className="absolute inset-1 rounded-full border border-surface/30 bg-[#0E0F16]/90 backdrop-blur-md flex items-center justify-center shadow-inner">
            {/* Center Core Dot */}
            <div className="w-3 h-3 rounded-full bg-surface shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
          </div>
        </div>

        {/* Orb Text Pill */}
        <span className="text-[11px] font-medium tracking-wide text-fg-subtle">
          {orbLabel}
        </span>
      </div>

      {/* 2. Headline */}
      <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.08] max-w-3xl drop-shadow-md">
        <span className="block">{headlineLine1}</span>
        <span className="block text-slate-200">{headlineLine2}</span>
      </h1>

      {/* 3. Description */}
      <p className="mt-4 text-xs sm:text-sm text-fg-subtle max-w-lg mx-auto font-normal leading-relaxed">
        {description}
      </p>

      {/* 4. Action Buttons */}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onPrimaryClick}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-surface hover:bg-canvas-subtle active:scale-95 text-fg font-semibold text-xs transition-all cursor-pointer shadow-lg shadow-white/5"
        >
          <span>{primaryBtnText}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onSecondaryClick}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface/5 hover:bg-surface/10 active:scale-95 text-fg-subtle border border-surface/10 font-medium text-xs transition-all cursor-pointer"
        >
          <Play className="w-3 h-3 fill-current" />
          <span>{secondaryBtnText}</span>
        </button>
      </div>

      {/* 5. Footnote */}
      <p className="mt-5 text-[11px] text-fg-muted font-medium">
        {footnoteText}
      </p>
    </section>
  );
};

