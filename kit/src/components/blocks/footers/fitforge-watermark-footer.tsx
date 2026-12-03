// Ported from MyUILibrary (FitforgeWatermarkFooter) onto kit tokens.
import * as React from "react";
import { Dumbbell, ArrowUpRight } from "@/lib/icons";

export interface FooterLinkItem {
  label: string;
  href?: string;
  external?: boolean;
}

export interface FitforgeWatermarkFooterProps {
  brandName?: string;
  brandTagline?: string;
  brandSubtitle?: string;
  watermarkText?: string;
  programs?: FooterLinkItem[];
  resources?: FooterLinkItem[];
  support?: FooterLinkItem[];
  copyrightText?: string;
  className?: string;
}

export const FitforgeWatermarkFooter: React.FC<FitforgeWatermarkFooterProps> = ({
  brandName = 'FITFORGE',
  brandTagline = 'Transform your body, elevate your life.',
  brandSubtitle = 'Premium fitness coaching since 2019',
  watermarkText = 'FITFORGE',
  programs = [
    { label: 'Personal Training', href: '#' },
    { label: 'Nutrition Coaching', href: '#' },
    { label: 'Group Classes', href: '#' },
    { label: 'Online Membership', href: '#' },
  ],
  resources = [
    { label: 'About Us', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Success Stories', href: '#', external: true },
  ],
  support = [
    { label: 'Contact', href: '#' },
    { label: 'Member Portal', href: '#', external: true },
    { label: 'FAQ', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
  copyrightText = '© 2024 Fitforge Inc. All rights reserved.',
  className = '',
}) => {
  return (
    <footer
      className={`relative w-full rounded-3xl bg-[#08090C] border border-surface/10 text-white overflow-hidden p-6 sm:p-12 lg:p-16 shadow-2xl select-none flex flex-col justify-between ${className}`}
    >
      {/* Top Links & Brand Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 relative z-10 pb-16">
        {/* Left Brand Column */}
        <div className="lg:col-span-4 flex flex-col justify-between text-left">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-surface/10 border border-surface/20 flex items-center justify-center text-white">
                <Dumbbell className="w-4 h-4" />
              </div>
              <span className="text-base font-black tracking-widest text-white">
                {brandName}
              </span>
            </div>

            <p className="text-sm font-semibold text-slate-200 max-w-xs leading-relaxed">
              {brandTagline}
            </p>
          </div>

          <p className="mt-8 lg:mt-0 text-[11px] text-fg-muted font-mono">
            {brandSubtitle}
          </p>
        </div>

        {/* Right Navigation Columns */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 text-left">
          {/* Programs */}
          <div>
            <h4 className="text-xs font-bold text-fg-subtle uppercase tracking-wider mb-4">
              Programs
            </h4>
            <ul className="space-y-2.5">
              {programs.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href || '#'}
                    className="text-xs text-fg-subtle hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-bold text-fg-subtle uppercase tracking-wider mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5">
              {resources.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href || '#'}
                    className="inline-flex items-center gap-1 text-xs text-fg-subtle hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    {item.external && <ArrowUpRight className="w-3 h-3 text-fg-muted" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-bold text-fg-subtle uppercase tracking-wider mb-4">
              Support
            </h4>
            <ul className="space-y-2.5">
              {support.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href || '#'}
                    className="inline-flex items-center gap-1 text-xs text-fg-subtle hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    {item.external && <ArrowUpRight className="w-3 h-3 text-fg-muted" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Massive Brand Watermark Typography at Bottom */}
      <div className="relative w-full overflow-hidden flex items-center justify-center pt-8 border-t border-surface/5">
        <span className="font-black text-6xl sm:text-8xl md:text-9xl lg:text-[140px] text-white/[0.04] tracking-[0.18em] leading-none pointer-events-none select-none text-center uppercase whitespace-nowrap">
          {watermarkText}
        </span>
      </div>

      {/* Subtle Bottom Bar */}
      <div className="relative z-10 pt-4 flex flex-col sm:flex-row items-center justify-between text-[11px] text-fg-muted font-mono gap-2">
        <span>{copyrightText}</span>
        <span>Built for high performance</span>
      </div>
    </footer>
  );
};

