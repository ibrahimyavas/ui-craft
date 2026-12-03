// Ported from MyUILibrary (PlainformEditorialNavbar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ArrowUpRight } from "@/lib/icons";

export interface PlainformLinkItem {
  id: string;
  label: string;
  href?: string;
}

export interface PlainformEditorialNavbarProps {
  brandName?: string;
  links?: PlainformLinkItem[];
  defaultActiveId?: string;
  loginText?: string;
  ctaText?: string;
  onLoginClick?: () => void;
  onCtaClick?: () => void;
  className?: string;
}

export const PlainformEditorialNavbar: React.FC<PlainformEditorialNavbarProps> = ({
  brandName = 'Plainform',
  links = [
    { id: 'work', label: 'Work', href: '#' },
    { id: 'services', label: 'Services', href: '#' },
    { id: 'about', label: 'About', href: '#' },
    { id: 'journal', label: 'Journal', href: '#' },
  ],
  defaultActiveId = 'work',
  loginText = 'Log in',
  ctaText = 'Talk to us',
  onLoginClick,
  onCtaClick,
  className = '',
}) => {
  const [activeId, setActiveId] = useState(defaultActiveId);

  return (
    <header
      className={`w-full bg-black/95 text-white border-b border-surface/10 px-6 sm:px-12 py-4 select-none backdrop-blur-md transition-all ${className}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left Brand with Square Dot Monogram */}
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-surface" />
          <span className="font-bold text-sm sm:text-base text-white tracking-tight font-sans">
            {brandName}
          </span>
        </div>

        {/* Center Links with Underline Indicator */}
        <nav className="flex items-center gap-6 sm:gap-8 text-xs font-medium">
          {links.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href || '#'}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveId(item.id);
                }}
                className={`relative py-1 transition-colors ${
                  isActive ? 'text-white font-semibold' : 'text-fg-subtle hover:text-slate-200'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-surface rounded-full transition-all" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Log in + Pill Outline "Talk to us ↗" */}
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={onLoginClick}
            className="text-xs font-medium text-fg-subtle hover:text-white transition-colors cursor-pointer"
          >
            {loginText}
          </button>

          <button
            type="button"
            onClick={onCtaClick}
            className="inline-flex items-center gap-1 text-xs font-medium text-white px-4 py-1.5 rounded-full border border-surface/20 hover:border-surface/50 hover:bg-surface/5 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
          >
            <span>{ctaText}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};

