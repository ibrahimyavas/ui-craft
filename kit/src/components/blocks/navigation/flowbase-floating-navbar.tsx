// Ported from MyUILibrary (FlowbaseFloatingNavbar) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface FlowbaseFloatingNavbarProps {
  brandName?: string;
  links?: { label: string; href?: string }[];
  loginText?: string;
  ctaText?: string;
  onLoginClick?: () => void;
  onCtaClick?: () => void;
  className?: string;
}

export const FlowbaseFloatingNavbar: React.FC<FlowbaseFloatingNavbarProps> = ({
  brandName = 'Flowbase',
  links = [
    { label: 'Product', href: '#' },
    { label: 'Community', href: '#' },
    { label: 'Pricing', href: '#' },
  ],
  loginText = 'Log in',
  ctaText = 'Try For Free',
  onLoginClick,
  onCtaClick,
  className = '',
}) => {
  const [activeLink, setActiveLink] = useState('Product');

  return (
    <header className={`relative w-full flex justify-center px-4 py-6 overflow-hidden ${className}`}>
      {/* Ambient purple backlight glow as seen in the image */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-24 bg-purple-600/20 blur-3xl rounded-full pointer-events-none" />

      {/* Floating Glass Pill Capsule */}
      <div className="relative z-10 w-full max-w-4xl rounded-full bg-[#121118]/85 border border-surface/10 px-7 sm:px-9 py-2.5 flex items-center justify-between shadow-2xl backdrop-blur-xl select-none transition-all">
        {/* Left: Brand Name */}
        <div className="flex items-center">
          <span className="font-extrabold text-sm sm:text-base text-white tracking-tight font-sans">
            {brandName}
          </span>
        </div>

        {/* Center: Clean Nav Links */}
        <nav className="flex items-center gap-6 sm:gap-8 text-xs font-medium">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href || '#'}
              onClick={(e) => {
                e.preventDefault();
                setActiveLink(link.label);
              }}
              className={`transition-colors ${
                activeLink === link.label
                  ? 'text-white font-semibold'
                  : 'text-fg-subtle hover:text-slate-200'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Log in & White Pill CTA */}
        <div className="flex items-center gap-4 sm:gap-6">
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
            className="text-xs font-bold text-fg bg-surface hover:bg-canvas-subtle active:scale-95 px-5 py-2 rounded-full transition-all shadow-lg cursor-pointer whitespace-nowrap"
          >
            {ctaText}
          </button>
        </div>
      </div>
    </header>
  );
};

