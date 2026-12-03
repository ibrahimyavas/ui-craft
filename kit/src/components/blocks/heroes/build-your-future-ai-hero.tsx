// Ported from MyUILibrary (BuildYourFutureAiHero) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ArrowRight, ArrowUp,  Check } from "@/lib/icons";

export interface BuildYourFutureAiHeroProps {
  offerBadgeText?: string;
  headline?: string;
  brandName?: string;
  description?: string;
  ctaText?: string;
  promptPlaceholder?: string;
  footerCaption?: string;
  onCtaClick?: () => void;
  onPromptSubmit?: (prompt: string) => void;
  className?: string;
}

export const BuildYourFutureAiHero: React.FC<BuildYourFutureAiHeroProps> = ({
  offerBadgeText = 'FREE FOR 30 DAYS — LIMITED OFFER',
  headline = 'Build your future',
  brandName: _brandName = 'Acme',
  description = 'Acme is your personal AI Business Advisor. Monitor your metrics, forecasts, revenue and optimize your growth strategy—all in one place.',
  ctaText = 'GET STARTED',
  promptPlaceholder = 'Ask me anything...',
  footerCaption = 'Track everything. Ask anything.',
  onCtaClick,
  onPromptSubmit,
  className = '',
}) => {
  const [prompt, setPrompt] = useState('');
  const [submittedPrompt, setSubmittedPrompt] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setSubmittedPrompt(prompt);
    onPromptSubmit?.(prompt);
    setTimeout(() => setSubmittedPrompt(null), 3500);
  };

  return (
    <section
      className={`relative w-full rounded-3xl bg-[#08090C] border border-surface/10 text-white overflow-hidden p-6 sm:p-12 lg:p-16 shadow-2xl flex flex-col items-center justify-center text-center select-none ${className}`}
    >
      {/* Subtle ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-surface/[0.03] blur-3xl rounded-full pointer-events-none" />

      {/* 1. Top Limited Offer Pill Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface/5 border border-surface/10 text-[10px] sm:text-[11px] font-mono tracking-wider text-fg-subtle uppercase shadow-xs mb-6">
        <span>{offerBadgeText}</span>
      </div>

      {/* 2. Editorial Italic Serif Headline */}
      <h1 className="font-serif italic text-4xl sm:text-6xl lg:text-7xl font-normal text-white tracking-tight leading-[1.08] max-w-3xl drop-shadow-md">
        {headline}
      </h1>

      {/* 3. Subtitle / Description */}
      <p className="mt-4 text-xs sm:text-sm text-fg-subtle max-w-lg mx-auto font-normal leading-relaxed">
        {description}
      </p>

      {/* 4. Primary CTA Button (GET STARTED →) */}
      <button
        type="button"
        onClick={onCtaClick}
        className="mt-6 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-surface hover:bg-canvas-subtle active:scale-95 text-fg font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-xl shadow-white/5"
      >
        <span>{ctaText}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      {/* 5. Floating AI Prompt Input Capsule */}
      <div className="w-full max-w-md mt-10">
        <form
          onSubmit={handleSubmit}
          className="relative w-full bg-[#16171D] hover:bg-[#1A1B22] focus-within:bg-[#1A1B22] border border-surface/10 rounded-full p-1.5 pl-5 flex items-center justify-between gap-3 shadow-2xl transition-all focus-within:ring-2 focus-within:ring-surface/20"
        >
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={promptPlaceholder}
            className="w-full bg-transparent text-white placeholder:text-fg-muted text-xs sm:text-sm outline-none font-medium"
          />

          <button
            type="submit"
            title="Soruyu Gönder"
            className="w-8 h-8 rounded-full bg-surface/10 hover:bg-surface/20 active:scale-90 text-white flex items-center justify-center transition-all shrink-0 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </form>

        {submittedPrompt && (
          <p className="text-[11px] text-emerald-400 font-medium mt-2 flex items-center justify-center gap-1">
            <Check className="w-3 h-3" /> "{submittedPrompt}" AI danışmanına iletildi!
          </p>
        )}

        {/* 6. Sub-caption below prompt */}
        <p className="mt-3 text-[11px] text-fg-muted font-medium tracking-wide">
          {footerCaption}
        </p>
      </div>
    </section>
  );
};

