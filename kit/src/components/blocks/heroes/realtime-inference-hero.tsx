// Ported from MyUILibrary (RealtimeInferenceHero) onto kit tokens.
import * as React from "react";
import { ArrowRight } from "@/lib/icons";

export interface RealtimeInferenceHeroProps {
  badgeText?: string;
  headlineLine1?: string;
  headlineLine2?: string;
  description?: string;
  primaryBtnText?: string;
  secondaryBtnText?: string;
  trustedByText?: string;
  clients?: string[];
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  className?: string;
}

export const RealtimeInferenceHero: React.FC<RealtimeInferenceHeroProps> = ({
  badgeText = 'Dynamics — Inference platform',
  headlineLine1 = 'Models that think',
  headlineLine2 = 'in real time.',
  description = 'Deploy, route, and scale inference across any model with a single endpoint. Sub-second responses, streamed from the edge, priced by the token.',
  primaryBtnText = 'Deploy a model',
  secondaryBtnText = 'View pricing',
  trustedByText = 'POWERING INFERENCE FOR',
  clients = ['Northwind', 'Vala', 'Cortex', 'Odyssey', 'Lucent'],
  onPrimaryClick,
  onSecondaryClick,
  className = '',
}) => {
  return (
    <section
      className={`relative w-full rounded-3xl bg-[#06070A] border border-surface/10 text-white overflow-hidden p-6 sm:p-14 lg:p-20 shadow-2xl flex flex-col justify-center text-left select-none ${className}`}
    >
      {/* Top Left "NEW" Tag */}
      <div className="absolute top-4 left-4 z-20">
        <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 font-mono text-[10px] font-bold tracking-wider uppercase">
          NEW
        </span>
      </div>

      {/* Electric Blue Neural Plasma Waves (Right & Background Graphic) */}
      <div className="absolute -top-10 -right-10 sm:right-0 w-[450px] sm:w-[650px] h-[550px] pointer-events-none overflow-hidden opacity-85">
        <div className="absolute inset-0 bg-gradient-to-l from-blue-600/30 via-indigo-500/20 to-transparent blur-[60px] rounded-full" />
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full object-cover mix-blend-screen opacity-90 animate-pulse duration-1000"
        >
          <defs>
            <linearGradient id="neuralGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#6366f1" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.1" />
            </linearGradient>
            <filter id="blurFilter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
          </defs>
          <path
            d="M 120,40 Q 280,140 240,280 T 460,420"
            fill="none"
            stroke="url(#neuralGlow)"
            strokeWidth="38"
            filter="url(#blurFilter)"
          />
          <path
            d="M 180,80 Q 320,180 290,320 T 490,460"
            fill="none"
            stroke="#60a5fa"
            strokeWidth="16"
            strokeOpacity="0.6"
          />
          <path
            d="M 220,120 Q 340,220 310,340 T 490,480"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeOpacity="0.8"
          />
        </svg>
      </div>

      {/* Content Container (Left-aligned as in screenshot) */}
      <div className="relative z-10 max-w-xl">
        {/* 1. Header Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface/5 border border-surface/10 text-xs text-fg-subtle mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
          <span className="font-medium">{badgeText}</span>
        </div>

        {/* 2. Main Headline */}
        <h1 className="text-4xl sm:text-6xl font-bold text-white tracking-tight leading-[1.08]">
          <span className="block">{headlineLine1}</span>
          <span className="block text-slate-200">{headlineLine2}</span>
        </h1>

        {/* 3. Subtitle / Description */}
        <p className="mt-4 text-xs sm:text-sm text-fg-subtle font-normal leading-relaxed max-w-lg">
          {description}
        </p>

        {/* 4. Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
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

        {/* 5. Trust / Powering Clients Strip */}
        <div className="mt-14 pt-4">
          <p className="text-[10px] font-mono tracking-widest text-fg-muted uppercase mb-3">
            {trustedByText}
          </p>
          <div className="flex flex-wrap items-center gap-6 text-fg-subtle font-medium text-xs sm:text-sm opacity-70">
            {clients.map((c, i) => (
              <span key={i} className="hover:text-white transition-colors tracking-wide">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

