// Ported from MyUILibrary (MotionLikeWaterHero) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ArrowRight,   Waves } from "@/lib/icons";

export interface FluidShaderPreset {
  id: string;
  name: string;
  bgGradient: string;
  causticOverlay: string;
}

export const FLUID_SHADER_PRESETS: FluidShaderPreset[] = [
  {
    id: 'deep-oceanic',
    name: 'Derin Okyanus & Kostikler',
    bgGradient: 'from-blue-950 via-inverse to-black',
    causticOverlay: 'radial-gradient(ellipse at 70% 30%, rgba(56, 189, 248, 0.45) 0%, rgba(30, 58, 138, 0.2) 50%, transparent 80%), radial-gradient(ellipse at 30% 70%, rgba(14, 165, 233, 0.35) 0%, transparent 60%)',
  },
  {
    id: 'cyan-caustics',
    name: 'Turkuaz Kıyı Dalgaları',
    bgGradient: 'from-cyan-950 via-teal-950 to-black',
    causticOverlay: 'radial-gradient(ellipse at 50% 50%, rgba(6, 182, 212, 0.45) 0%, rgba(13, 148, 136, 0.2) 55%, transparent 80%)',
  },
  {
    id: 'aurora-shimmer',
    name: 'Kuzey Işıkları & Sıvı Akış',
    bgGradient: 'from-indigo-950 via-purple-950 to-black',
    causticOverlay: 'radial-gradient(ellipse at 60% 40%, rgba(168, 85, 247, 0.4) 0%, rgba(79, 70, 229, 0.2) 60%, transparent 80%)',
  },
  {
    id: 'liquid-mercury',
    name: 'Sıvı Cıva & Metalik Parlama',
    bgGradient: 'from-inverse via-inverse to-black',
    causticOverlay: 'radial-gradient(ellipse at 50% 40%, rgba(226, 232, 240, 0.35) 0%, rgba(148, 163, 184, 0.15) 50%, transparent 75%)',
  },
];

export interface MotionLikeWaterHeroProps {
  badgeText?: string;
  headlineLine1?: string;
  headlineLine2?: string;
  description?: string;
  primaryBtnText?: string;
  secondaryBtnText?: string;
  activePresetId?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  className?: string;
}

export const MotionLikeWaterHero: React.FC<MotionLikeWaterHeroProps> = ({
  badgeText = 'Fluid, in real time',
  headlineLine1 = 'Motion that feels',
  headlineLine2 = 'like water.',
  description = 'Tide is a rendering engine for interfaces that breathe. Ship living surfaces that respond to every scroll, hover, and gesture — at sixty frames a second.',
  primaryBtnText = 'Explore the engine',
  secondaryBtnText = 'Watch the reel',
  activePresetId = 'deep-oceanic',
  onPrimaryClick,
  onSecondaryClick,
  className = '',
}) => {
  const [selectedPreset, setSelectedPreset] = useState(
    FLUID_SHADER_PRESETS.find((p) => p.id === activePresetId) || FLUID_SHADER_PRESETS[0]
  );
  const [isInteracting, setIsInteracting] = useState(false);

  return (
    <section
      className={`relative w-full rounded-3xl bg-[#090A0E] border border-surface/10 text-white overflow-hidden p-6 sm:p-12 lg:p-14 shadow-2xl flex flex-col items-center justify-center text-center select-none ${className}`}
    >
      {/* Top Left "NEW" Tag */}
      <div className="absolute top-4 left-4 z-20">
        <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 font-mono text-[10px] font-bold tracking-wider uppercase">
          NEW
        </span>
      </div>

      {/* 1. Header Pill: Fluid, in real time */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface/5 border border-surface/10 text-xs text-fg-subtle mb-5">
        <Waves className="w-3.5 h-3.5 text-cyan-400" />
        <span className="font-medium">{badgeText}</span>
      </div>

      {/* 2. Main Headline */}
      <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.08] max-w-3xl drop-shadow-md">
        <span className="block">{headlineLine1}</span>
        <span className="block text-fg-subtle">{headlineLine2}</span>
      </h1>

      {/* 3. Subtitle / Description */}
      <p className="mt-4 text-xs sm:text-sm text-fg-subtle max-w-xl mx-auto font-normal leading-relaxed">
        {description}
      </p>

      {/* 4. Action Buttons */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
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
          <span>{secondaryBtnText}</span>
        </button>
      </div>

      {/* 5. Fluid Shader / Water Motion Viewport Card */}
      <div className="w-full max-w-2xl mt-10 relative">
        {/* Living Caustics Card Window */}
        <div
          onMouseEnter={() => setIsInteracting(true)}
          onMouseLeave={() => setIsInteracting(false)}
          className={`w-full h-48 sm:h-64 rounded-t-3xl border-t border-x border-surface/15 overflow-hidden relative shadow-2xl transition-all duration-700 bg-gradient-to-br ${selectedPreset.bgGradient}`}
        >
          {/* Simulated Living Caustic Waves with dynamic CSS ripple */}
          <div
            className={`absolute inset-0 transition-opacity duration-500 ${
              isInteracting ? 'opacity-90 scale-105' : 'opacity-70'
            }`}
            style={{ backgroundImage: selectedPreset.causticOverlay }}
          />

          {/* Animated Wave Curvature Lines */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.15)_0%,transparent_60%)] animate-pulse" />

          {/* Live Shader Badge */}
          <div className="absolute top-3 left-4 flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-surface/10 text-[10px] font-mono text-cyan-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span>Live shader</span>
          </div>

          {/* Quick Preset Selector in bottom right */}
          <div className="absolute bottom-3 right-4 flex items-center gap-1.5 bg-black/50 backdrop-blur-md p-1 rounded-xl border border-surface/10">
            {FLUID_SHADER_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPreset(p)}
                title={p.name}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-medium transition-all ${
                  selectedPreset.id === p.id
                    ? 'bg-surface/20 text-white font-bold'
                    : 'text-fg-subtle hover:text-white'
                }`}
              >
                {p.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

