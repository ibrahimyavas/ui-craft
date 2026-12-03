// Ported from MyUILibrary (NorthwindPillNavbar) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface NavLinkItem {
  label: string;
  href?: string;
}

export interface NorthwindPillNavbarProps {
  brandName?: string;
  leftLinks?: NavLinkItem[];
  loginText?: string;
  ctaText?: string;
  ctaColor?: string;
  onLoginClick?: () => void;
  onCtaClick?: () => void;
  className?: string;
}

export const NorthwindPillNavbar: React.FC<NorthwindPillNavbarProps> = ({
  brandName = 'northwind',
  leftLinks = [
    { label: 'Overview', href: '#' },
    { label: 'Stories', href: '#' },
    { label: 'Our Why', href: '#' },
    { label: 'FAQs', href: '#' },
  ],
  loginText = 'Login',
  ctaText = 'Start Testing',
  ctaColor = '#FF5500',
  onLoginClick,
  onCtaClick,
  className = '',
}) => {
  const [activeLink, setActiveLink] = useState('Overview');

  return (
    <header className={`w-full flex justify-center px-4 py-4 ${className}`}>
      <div className="w-full max-w-5xl rounded-full bg-[#121316] border border-surface/10 px-6 sm:px-8 py-2.5 flex items-center justify-between shadow-2xl backdrop-blur-md select-none transition-all">
        {/* Left Navigation Links */}
        <nav className="flex items-center gap-4 sm:gap-6 text-xs">
          {leftLinks.map((link) => (
            <a
              key={link.label}
              href={link.href || '#'}
              onClick={(e) => {
                e.preventDefault();
                setActiveLink(link.label);
              }}
              className={`transition-colors font-medium ${
                activeLink === link.label
                  ? 'text-white font-semibold'
                  : 'text-fg-subtle hover:text-slate-200'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Center Brand Name */}
        <div className="flex items-center justify-center">
          <span className="font-semibold text-white tracking-tight text-sm sm:text-base font-sans lowercase">
            {brandName}
          </span>
        </div>

        {/* Right Actions: Login & Orange Pill CTA */}
        <div className="flex items-center gap-4 sm:gap-5">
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
            style={{ backgroundColor: ctaColor }}
            className="text-xs font-bold text-white px-5 py-2 rounded-full hover:brightness-110 active:scale-95 transition-all shadow-md cursor-pointer whitespace-nowrap"
          >
            {ctaText}
          </button>
        </div>
      </div>
    </header>
  );
};

