// Ported from MyUILibrary (HalcyonPillFloatingNavbar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Sparkles, ArrowRight } from "@/lib/icons";

export interface HalcyonPillFloatingNavbarProps {
  brandName?: string;
  activeItem?: string;
  ctaText?: string;
  className?: string;
  onCtaClick?: () => void;
}

export const DEFAULT_PILL_NAV_LINKS = ['Product', 'Customers', 'Pricing', 'Docs'];

export const HalcyonPillFloatingNavbar: React.FC<HalcyonPillFloatingNavbarProps> = ({
  brandName = 'Halcyon',
  activeItem = 'Product',
  ctaText = 'Get started',
  className = '',
  onCtaClick,
}) => {
  const [selected, setSelected] = useState(activeItem);

  return (
    <nav
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#090A0E] text-slate-200 border border-surface/10 px-4 sm:px-6 py-3 select-none shadow-2xl flex items-center justify-between relative z-40 ${className}`}
    >
      {/* ================= LEFT BRAND LOGO ================= */}
      <div className="flex items-center gap-3 cursor-pointer group">
        <div className="w-8 h-8 rounded-xl bg-surface text-fg flex items-center justify-center shadow-md transition-transform group-hover:scale-105">
          <Sparkles className="w-4 h-4 fill-black text-fg" />
        </div>
        <span className="text-base font-bold text-white tracking-tight font-sans">
          {brandName}
        </span>
      </div>

      {/* ================= CENTER NAVIGATION PILLS ================= */}
      <div className="hidden sm:flex items-center gap-2">
        {DEFAULT_PILL_NAV_LINKS.map((link) => {
          const isActive = selected === link;
          return (
            <button
              key={link}
              type="button"
              onClick={() => setSelected(link)}
              className={`px-4 py-2 rounded-xl text-xs transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#1C1F28] text-white font-bold shadow-xs'
                  : 'text-fg-subtle hover:text-white font-medium hover:bg-surface/5'
              }`}
            >
              {link}
            </button>
          );
        })}
      </div>

      {/* ================= RIGHT CTA BUTTON ================= */}
      <button
        type="button"
        onClick={onCtaClick}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface hover:bg-line text-fg text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95"
      >
        <span>{ctaText}</span>
        <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
      </button>
    </nav>
  );
};

// Convenient Export Aliases
export const FloatingPillNavHeader = HalcyonPillFloatingNavbar;
export const MinimalPillNavbar = HalcyonPillFloatingNavbar;
export const SparkleBrandNavbar = HalcyonPillFloatingNavbar;

