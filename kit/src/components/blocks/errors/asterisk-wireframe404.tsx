// Ported from MyUILibrary (AsteriskWireframe404) onto kit tokens.
import * as React from "react";

export interface AsteriskWireframe404Props {
  watermarkText?: string;
  headline?: string;
  subtitle?: string;
  buttonText?: string;
  onBackHome?: () => void;
  className?: string;
}

export const AsteriskWireframe404: React.FC<AsteriskWireframe404Props> = ({
  watermarkText = '404',
  headline = 'Page not found.',
  subtitle = 'This page does not exist, please head back home and try again.',
  buttonText = 'Back to homepage',
  onBackHome,
  className = '',
}) => {
  return (
    <section
      className={`relative w-full min-h-[560px] sm:min-h-[640px] max-w-5xl mx-auto rounded-3xl bg-[#07080A] border border-surface/10 text-white overflow-hidden flex flex-col items-center justify-center text-center p-6 sm:p-12 shadow-2xl select-none ${className}`}
    >
      {/* 1. Giant Outlined Wireframe 404 Watermark in Background */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="text-[220px] sm:text-[360px] md:text-[460px] font-black tracking-tight leading-none text-transparent"
          style={{
            WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.08)',
          }}
        >
          {watermarkText}
        </span>
      </div>

      {/* 2. Foreground Content */}
      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
        {/* Asterisk Symbol (from screenshot) */}
        <div className="w-12 h-12 flex items-center justify-center mb-6 text-white text-3xl font-light select-none">
          <svg
            className="w-9 h-9 fill-current"
            viewBox="0 0 24 24"
            fill="none"
          >
            {/* 8-point geometric asterisk */}
            <path
              d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07l14.14-14.14"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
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

