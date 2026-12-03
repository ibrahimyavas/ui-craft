// Ported from MyUILibrary (NorthwindSerifDownloadHero) onto kit tokens.
import * as React from "react";
import { ArrowRight } from "@/lib/icons";

export interface AccoladeItem {
  publication: string;
  award: string;
}

export interface NorthwindSerifDownloadHeroProps {
  badge?: string;
  headline?: string;
  subtitle?: string;
  ctaText?: string;
  accolades?: AccoladeItem[];
  onGetStarted?: () => void;
  className?: string;
}

export const DEFAULT_ACCOLADES: AccoladeItem[] = [
  {
    publication: 'Forbes',
    award: 'BEST BUDGETING APP 2024',
  },
  {
    publication: 'Fast Company',
    award: 'MOST INNOVATIVE COMPANIES 2024',
  },
];

export const NorthwindSerifDownloadHero: React.FC<NorthwindSerifDownloadHeroProps> = ({
  badge = 'NOW AVAILABLE: V2.0',
  headline: _headline = 'Download Northwind',
  subtitle = 'A calmer way to plan, track, and spend. Trusted by over 100,000 people.',
  ctaText = 'GET STARTED',
  accolades = DEFAULT_ACCOLADES,
  onGetStarted,
  className = '',
}) => {
  return (
    <section
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#090A0D] border border-surface/10 text-white overflow-hidden py-20 sm:py-28 px-6 sm:px-12 flex flex-col items-center text-center shadow-2xl select-none transition-all ${className}`}
    >
      {/* Top Pill Badge */}
      <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-surface/[0.04] border border-surface/10 text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-fg-subtle mb-8 shadow-inner">
        {badge}
      </div>

      {/* Main Serif Headline */}
      <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-white tracking-tight mb-6 leading-none">
        <span className="italic font-normal mr-2">Download</span>
        <span className="font-medium">Northwind</span>
      </h1>

      {/* Subtitle */}
      <p className="text-xs sm:text-sm text-fg-subtle max-w-md mx-auto leading-relaxed mb-10 font-normal">
        {subtitle}
      </p>

      {/* Primary CTA Button */}
      <button
        type="button"
        onClick={onGetStarted}
        className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-surface hover:bg-line active:scale-95 text-fg font-bold text-xs tracking-wider uppercase transition-all duration-200 shadow-xl cursor-pointer mb-20"
      >
        <span>{ctaText}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      {/* Bottom Press & Accolades Proof */}
      <div className="flex items-center justify-center gap-12 sm:gap-20 pt-8 border-t border-surface/5 w-full max-w-lg mx-auto flex-wrap">
        {accolades.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center gap-1">
            <span className="font-serif italic text-base sm:text-lg text-white">
              {item.publication}
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono tracking-wider text-fg-subtle uppercase">
              {item.award}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

