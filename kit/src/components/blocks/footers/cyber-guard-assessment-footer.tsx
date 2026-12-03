// Ported from MyUILibrary (CyberGuardAssessmentFooter) onto kit tokens.
import * as React from "react";
import { ShieldCheck, ArrowRight } from "@/lib/icons";

export interface CyberGuardAssessmentFooterProps {
  bannerText?: string;
  brandName?: string;
  brandDescription?: string;
  servicesLinks?: { label: string; href?: string }[];
  companyLinks?: { label: string; href?: string }[];
  copyrightText?: string;
  onBannerClick?: () => void;
  className?: string;
}

export const CyberGuardAssessmentFooter: React.FC<CyberGuardAssessmentFooterProps> = ({
  bannerText = 'SCHEDULE A SECURITY ASSESSMENT FOR YOUR BUSINESS',
  brandName = 'CyberGuard',
  brandDescription = 'CyberGuard provides enterprise-grade cybersecurity solutions that protect your infrastructure from emerging threats, reliably.',
  servicesLinks = [
    { label: 'Penetration Testing', href: '#' },
    { label: 'Security Audits', href: '#' },
    { label: 'Threat Intelligence', href: '#' },
    { label: 'Incident Response', href: '#' },
    { label: 'Compliance Services', href: '#' },
  ],
  companyLinks = [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Book a Meeting', href: '#' },
    { label: 'FAQ', href: '#' },
  ],
  copyrightText = '© 2024 CyberGuard Security. All rights reserved.',
  onBannerClick,
  className = '',
}) => {
  return (
    <footer
      className={`relative w-full rounded-3xl bg-[#08090C] border border-surface/10 text-white overflow-hidden shadow-2xl select-none flex flex-col justify-between ${className}`}
    >
      {/* Top Prominent Assessment Banner */}
      <div
        onClick={onBannerClick}
        className="w-full py-4 px-6 sm:px-12 bg-surface/[0.03] hover:bg-surface/[0.06] border-b border-surface/10 flex items-center justify-between cursor-pointer transition-colors group"
      >
        <span className="font-mono text-xs sm:text-sm font-bold tracking-widest text-slate-200 group-hover:text-white uppercase">
          {bannerText}
        </span>
        <div className="flex items-center gap-1.5 text-xs text-fg-subtle group-hover:text-white transition-colors">
          <span>Get Started</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="p-6 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 text-left">
        {/* Left Brand Column */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="text-base font-bold text-white tracking-tight">
                {brandName}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-fg-subtle leading-relaxed font-normal max-w-sm">
              {brandDescription}
            </p>
          </div>

          <div className="mt-8 flex items-center gap-2 text-[11px] font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>SOC 2 Type II Certified & ISO 27001</span>
          </div>
        </div>

        {/* Right Navigation Columns */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xs font-bold text-fg-subtle tracking-wider uppercase mb-4">
              Services & Solutions
            </h4>
            <ul className="space-y-2.5">
              {servicesLinks.map((item, idx) => (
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

          <div>
            <h4 className="text-xs font-bold text-fg-subtle tracking-wider uppercase mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((item, idx) => (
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
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="px-6 sm:px-12 py-5 border-t border-surface/5 flex items-center justify-between text-[11px] text-fg-muted font-mono">
        <span>{copyrightText}</span>
        <span>Infrastructure Defense</span>
      </div>
    </footer>
  );
};

