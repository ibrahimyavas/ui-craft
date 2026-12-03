// Ported from MyUILibrary (AnswersNotDashboardsHero) onto kit tokens.
import * as React from "react";
import { ArrowRight } from "@/lib/icons";

export interface StatItem {
  value: string;
  label: string;
}

export interface AnswersNotDashboardsHeroProps {
  headlineLine1?: string;
  headlineLine2?: string;
  description?: string;
  primaryBtnText?: string;
  secondaryBtnText?: string;
  trustedByText?: string;
  companies?: string[];
  stats?: StatItem[];
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  className?: string;
}

export const AnswersNotDashboardsHero: React.FC<AnswersNotDashboardsHeroProps> = ({
  headlineLine1 = 'Answers, not',
  headlineLine2 = 'dashboards.',
  description = 'Meridian reads your product data and surfaces the few decisions that matter — every morning, for every team.',
  primaryBtnText = 'Start free',
  secondaryBtnText = 'See a live board',
  trustedByText = 'TRUSTED BY DATA TEAMS AT',
  companies = ['Halcyon', 'VERTEX', 'loopwork', 'Nimbus', 'FORMA', 'ordine'],
  stats = [
    { value: '4.2B', label: 'EVENTS PROCESSED DAILY' },
    { value: '38ms', label: 'MEDIAN QUERY TIME' },
    { value: '99.99%', label: 'UPTIME LAST 12 MONTHS' },
    { value: '3,100+', label: 'TEAMS ON MERIDIAN' },
  ],
  onPrimaryClick,
  onSecondaryClick,
  className = '',
}) => {
  return (
    <section
      className={`relative w-full rounded-3xl bg-[#090A0E] border border-surface/10 text-white overflow-hidden p-6 sm:p-12 lg:p-16 shadow-2xl flex flex-col items-center justify-center text-center select-none ${className}`}
    >
      {/* Top Left "NEW" Tag */}
      <div className="absolute top-4 left-4 z-20">
        <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 font-mono text-[10px] font-bold tracking-wider uppercase">
          NEW
        </span>
      </div>

      {/* Subtle top ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[260px] bg-surface/[0.02] blur-3xl rounded-full pointer-events-none" />

      {/* 1. Main Headline */}
      <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.08] max-w-3xl drop-shadow-md">
        <span className="block">{headlineLine1}</span>
        <span className="block text-slate-100">{headlineLine2}</span>
      </h1>

      {/* 2. Subtitle / Description */}
      <p className="mt-4 text-xs sm:text-sm text-fg-subtle max-w-lg mx-auto font-normal leading-relaxed">
        {description}
      </p>

      {/* 3. Action Buttons */}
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

      {/* 4. Trusted By Logo Strip */}
      <div className="mt-14 w-full max-w-2xl">
        <p className="text-[10px] font-mono tracking-widest text-fg-muted uppercase mb-4">
          {trustedByText}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-fg-subtle font-medium text-xs sm:text-sm opacity-70">
          {companies.map((c, i) => (
            <span key={i} className="hover:text-white transition-colors tracking-wide">
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* 5. Bottom 4-Column KPI Stats Strip */}
      <div className="mt-12 pt-8 border-t border-surface/10 w-full max-w-4xl grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-surface/10">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex flex-col items-center justify-center px-4 py-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {stat.value}
            </span>
            <span className="mt-1 text-[9px] sm:text-[10px] font-mono tracking-wider text-fg-subtle uppercase">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

