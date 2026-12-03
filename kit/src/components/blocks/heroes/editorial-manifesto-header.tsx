// Ported from MyUILibrary (EditorialManifestoHeader) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {   ArrowRight } from "@/lib/icons";

export interface EditorialQuoteLine {
  boldText?: string;
  lightText?: string;
  normalText?: string;
}

export interface EditorialManifestoHeaderProps {
  tagline?: string;
  taglineColor?: string; // e.g. 'text-red-500'
  accentColor?: string; // e.g. '#EF4444' (red-500)
  quoteLines?: {
    line1Bold?: string;
    line1Light?: string;
    line2Normal?: string;
    line2Bold?: string;
    line2Light?: string;
    line3Normal?: string;
    line3Bold?: string;
    line4Bold?: string;
  };
  customQuoteText?: string; // If user provides a single string quote
  author?: string;
  role?: string;
  showBoundingBox?: boolean;
  showDotGrid?: boolean;
  showCornerHandles?: boolean;
  onExplore?: () => void;
  ctaText?: string;
  className?: string;
}

export const EditorialManifestoHeader: React.FC<EditorialManifestoHeaderProps> = ({
  tagline = 'I believe',
  taglineColor = 'text-[#EF4444]',
  accentColor = '#EF4444',
  quoteLines = {
    line1Bold: '"Design should be',
    line1Light: 'easy to',
    line2Normal: 'understand',
    line2Bold: 'because',
    line2Light: 'simple',
    line3Normal: 'ideas',
    line3Bold: 'are quicker to',
    line4Bold: 'grasp..."',
  },
  customQuoteText,
  author,
  role,
  showBoundingBox = true,
  showDotGrid = true,
  showCornerHandles = true,
  onExplore,
  ctaText,
  className = '',
}) => {
  const [, setIsHovered] = useState(false);

  return (
    <section
      className={`relative w-full min-h-[480px] sm:min-h-[540px] bg-black text-white flex items-center justify-center p-6 sm:p-12 lg:p-16 select-none overflow-hidden ${className}`}
    >
      {/* Background Ambient Depth Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] rounded-full blur-[140px]"
          style={{ backgroundColor: accentColor }}
        />
      </div>

      {/* ========================================================================= */}
      {/* 1. THE RED BOUNDING BOX CANVAS WITH 4 CORNER ANCHOR HANDLES */}
      {/* ========================================================================= */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative w-full max-w-4xl p-8 sm:p-14 lg:p-16 transition-all duration-300 ${
          showBoundingBox
            ? 'border border-[#EF4444]/90 dark:border-[#EF4444]'
            : 'border border-transparent'
        }`}
        style={{
          borderColor: showBoundingBox ? accentColor : 'transparent',
        }}
      >
        {/* 4 Corner Anchor Selection Handles (Görseldeki 4 Köşe Kırmızı Kare Tutamaçlar) */}
        {showCornerHandles && (
          <>
            {/* Top-Left */}
            <div
              className="absolute -top-1.5 -left-1.5 w-3 h-3 transition-transform duration-200 group-hover:scale-125 z-20"
              style={{ backgroundColor: accentColor }}
            />
            {/* Top-Right */}
            <div
              className="absolute -top-1.5 -right-1.5 w-3 h-3 transition-transform duration-200 group-hover:scale-125 z-20"
              style={{ backgroundColor: accentColor }}
            />
            {/* Bottom-Left */}
            <div
              className="absolute -bottom-1.5 -left-1.5 w-3 h-3 transition-transform duration-200 group-hover:scale-125 z-20"
              style={{ backgroundColor: accentColor }}
            />
            {/* Bottom-Right */}
            <div
              className="absolute -bottom-1.5 -right-1.5 w-3 h-3 transition-transform duration-200 group-hover:scale-125 z-20"
              style={{ backgroundColor: accentColor }}
            />
          </>
        )}

        {/* Subtle Micro-Dot Matrix Inside Bounding Box */}
        {showDotGrid && (
          <div
            className="absolute inset-0 opacity-[0.14] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, #FFFFFF 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
        )}

        {/* ========================================================================= */}
        {/* 2. HEADER CONTENT: TAGLINE + MULTI-WEIGHT DESIGN QUOTE */}
        {/* ========================================================================= */}
        <div className="relative z-10 space-y-4 sm:space-y-6">
          {/* Top Tagline / Belief Pre-title */}
          {tagline && (
            <div className="flex items-center gap-2">
              <span
                className={`text-xs sm:text-sm font-sans font-medium tracking-normal ${taglineColor}`}
                style={{ color: accentColor }}
              >
                {tagline}
              </span>
            </div>
          )}

          {/* Big Typography Quote with Weight Contrast */}
          {customQuoteText ? (
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-sans tracking-tight text-white leading-[1.12] sm:leading-[1.1]">
              {customQuoteText}
            </h1>
          ) : (
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-sans tracking-tight text-white leading-[1.12] sm:leading-[1.1] space-y-1">
              {/* Line 1: "Design should be easy to */}
              <div className="flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3.5">
                <span className="font-extrabold text-white">
                  {quoteLines.line1Bold}
                </span>
                <span className="font-extralight text-white/90">
                  {quoteLines.line1Light}
                </span>
              </div>

              {/* Line 2: understand because simple */}
              <div className="flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3.5">
                <span className="font-light text-white/90">
                  {quoteLines.line2Normal}
                </span>
                <span className="font-extrabold text-white">
                  {quoteLines.line2Bold}
                </span>
                <span className="font-extralight text-white/90">
                  {quoteLines.line2Light}
                </span>
              </div>

              {/* Line 3: ideas are quicker to */}
              <div className="flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3.5">
                <span className="font-light text-white/90">
                  {quoteLines.line3Normal}
                </span>
                <span className="font-extrabold text-white">
                  {quoteLines.line3Bold}
                </span>
              </div>

              {/* Line 4: grasp..." */}
              <div>
                <span className="font-black text-white tracking-normal">
                  {quoteLines.line4Bold}
                </span>
              </div>
            </h1>
          )}

          {/* Optional Author / Subtitle Footer */}
          {(author || ctaText) && (
            <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-surface/10">
              {author && (
                <div className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                  <div>
                    <span className="text-sm font-bold text-white block">
                      {author}
                    </span>
                    {role && (
                      <span className="text-xs text-white/60 block">
                        {role}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {ctaText && (
                <button
                  type="button"
                  onClick={onExplore}
                  className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white hover:text-red-400 transition-colors cursor-pointer group"
                >
                  <span>{ctaText}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

