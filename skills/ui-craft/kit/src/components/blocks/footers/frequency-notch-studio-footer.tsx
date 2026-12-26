// Ported from MyUILibrary (FrequencyNotchStudioFooter) onto kit tokens.
import * as React from "react";

const InstagramIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const XIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export interface FrequencyNotchStudioFooterProps {
  headline1?: string;
  headline2?: string;
  actionText1?: string;
  actionText2?: string;
  photoUrl?: string;
  copyrightText?: string;
  awardBadgeText?: string;
  onAction1Click?: () => void;
  onAction2Click?: () => void;
  className?: string;
}

export const FrequencyNotchStudioFooter: React.FC<FrequencyNotchStudioFooterProps> = ({
  headline1 = 'frequency',
  headline2 = 'studios',
  actionText1 = 'BOOK SESSION',
  actionText2 = 'JOIN WAITLIST',
  photoUrl = 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&auto=format&fit=crop&q=80',
  copyrightText = '© 2024 Frequency Studios. All rights reserved.',
  awardBadgeText = 'ANALOG & DIGITAL / GRAMMY WINNING ENGINEERS / EST. 2017',
  onAction1Click,
  onAction2Click,
  className = '',
}) => {
  return (
    <footer
      className={`relative w-full rounded-3xl bg-[#07080A] border border-surface/10 text-white overflow-hidden shadow-2xl select-none flex flex-col items-center text-center ${className}`}
    >
      {/* Top Notched Viewport Area with Studio Atmosphere */}
      <div className="relative w-full h-36 sm:h-44 overflow-hidden border-b border-surface/5">
        <img
          src={photoUrl}
          alt="Studio Atmosphere"
          className="w-full h-full object-cover object-center opacity-30 blur-[1px] hover:opacity-40 transition-opacity"
        />
        {/* Subtle radial shadow */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#07080A]/60 to-[#07080A]" />

        {/* Studio Notch Card Overlay */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 rounded-t-2xl bg-[#07080A] border-t border-x border-surface/10 text-[10px] font-mono tracking-widest text-fg-subtle uppercase">
          SOUND LAB & MASTERING
        </div>
      </div>

      {/* Main Studio Body */}
      <div className="py-12 px-6 sm:px-12 flex flex-col items-center max-w-2xl">
        {/* Lowercase Bold Brand Headline */}
        <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-none lowercase">
          <span className="block">{headline1}</span>
          <span className="block text-fg-subtle font-light mt-1">{headline2}</span>
        </h2>

        {/* Action Links */}
        <div className="mt-8 flex items-center justify-center gap-3 sm:gap-4 font-mono text-xs tracking-wider text-fg-subtle font-semibold">
          <button
            type="button"
            onClick={onAction1Click}
            className="hover:text-white transition-colors cursor-pointer"
          >
            {actionText1}
          </button>
          <span className="text-fg-body">—</span>
          <button
            type="button"
            onClick={onAction2Click}
            className="hover:text-white transition-colors cursor-pointer"
          >
            {actionText2}
          </button>
        </div>

        {/* Social Icons Row */}
        <div className="mt-8 flex items-center justify-center gap-4 text-fg-subtle">
          <a
            href="#"
            className="w-8 h-8 rounded-full bg-surface/5 hover:bg-surface/15 border border-surface/10 flex items-center justify-center hover:text-white transition-all"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
          <a
            href="#"
            className="w-8 h-8 rounded-full bg-surface/5 hover:bg-surface/15 border border-surface/10 flex items-center justify-center hover:text-white transition-all"
          >
            <XIcon className="w-3.5 h-3.5" />
          </a>
          <a
            href="#"
            className="w-8 h-8 rounded-full bg-surface/5 hover:bg-surface/15 border border-surface/10 flex items-center justify-center hover:text-white transition-all"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Bottom Bar with Grammy Engineers Citation */}
      <div className="w-full px-6 sm:px-12 py-5 border-t border-surface/5 flex flex-col sm:flex-row items-center justify-between text-[10px] text-fg-muted font-mono tracking-wider gap-2">
        <span>{copyrightText}</span>
        <span>{awardBadgeText}</span>
      </div>
    </footer>
  );
};
