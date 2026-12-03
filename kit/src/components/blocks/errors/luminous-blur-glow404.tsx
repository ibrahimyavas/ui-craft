// Ported from MyUILibrary (LuminousBlurGlow404) onto kit tokens.
import * as React from "react";

export interface LuminousBlurGlow404Props {
  glowCode?: string;
  headline?: string;
  subtitle?: string;
  buttonText?: string;
  onBackHome?: () => void;
  className?: string;
}

export const LuminousBlurGlow404: React.FC<LuminousBlurGlow404Props> = ({
  glowCode = '404',
  headline = 'The page you requested cannot be found.',
  subtitle = 'The link may be broken, or the page could have been taken down or renamed.',
  buttonText = 'Go back home',
  onBackHome,
  className = '',
}) => {
  return (
    <section
      className={`relative w-full min-h-[560px] sm:min-h-[640px] max-w-5xl mx-auto rounded-3xl bg-[#07080A] border border-surface/10 text-white overflow-hidden flex flex-col items-center justify-center text-center p-6 sm:p-12 shadow-2xl select-none ${className}`}
    >
      {/* 1. Giant Luminous Glowing & Blurred '404' in Background */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Deep Ambient Glow Layer */}
        <span className="text-[200px] sm:text-[320px] md:text-[420px] font-black tracking-tight leading-none text-white/20 blur-[70px] sm:blur-[90px] absolute">
          {glowCode}
        </span>

        {/* Sharper Inner Glow Layer */}
        <span className="text-[180px] sm:text-[300px] md:text-[380px] font-black tracking-tight leading-none text-white/35 blur-[35px] sm:blur-[45px]">
          {glowCode}
        </span>
      </div>

      {/* 2. Foreground Content */}
      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
        {/* Geometric Eye / Cutout Pill Monogram (from screenshot) */}
        <div className="flex items-center gap-2 mb-6 select-none">
          <div className="w-5 h-2 bg-surface rounded-full opacity-90" />
          <div className="w-8 h-8 rounded-full border-2 border-surface flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-surface" />
          </div>
          <div className="w-5 h-2 bg-surface rounded-full opacity-90" />
        </div>

        {/* Headline */}
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
          {headline}
        </h1>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-fg-subtle leading-relaxed max-w-md mb-8 font-normal">
          {subtitle}
        </p>

        {/* Action Button */}
        <button
          type="button"
          onClick={onBackHome}
          className="px-7 py-3 rounded-full bg-surface hover:bg-line active:scale-95 text-fg font-semibold text-xs sm:text-sm transition-all duration-200 shadow-xl cursor-pointer"
        >
          {buttonText}
        </button>
      </div>
    </section>
  );
};

