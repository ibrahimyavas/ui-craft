// Ported from MyUILibrary (QuotientBicolorSplitFooter) onto kit tokens.
import * as React from "react";
import { ArrowUpRight } from "@/lib/icons";

const GithubIcon = ({ className = 'w-3.5 h-3.5' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const XIcon = ({ className = 'w-3.5 h-3.5' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export interface QuotientBicolorSplitFooterProps {
  contactEmail?: string;
  brandName?: string;
  copyrightText?: string;
  className?: string;
}

export const QuotientBicolorSplitFooter: React.FC<QuotientBicolorSplitFooterProps> = ({
  contactEmail = 'hello@quotient.com',
  brandName = 'Quotient',
  copyrightText = '© 2025 Quotient Labs — All Rights Reserved',
  className = '',
}) => {
  return (
    <footer
      className={`relative w-full rounded-3xl bg-[#090A0E] border border-surface/10 overflow-hidden shadow-2xl select-none flex flex-col justify-between ${className}`}
    >
      {/* Upper Dark Section: 4 Distinct Studio & Community Columns */}
      <div className="p-8 sm:p-14 lg:p-16 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 text-left text-white">
        {/* PLAYGROUND */}
        <div>
          <h4 className="text-[11px] font-mono tracking-widest text-fg-muted uppercase mb-4">
            PLAYGROUND
          </h4>
          <ul className="space-y-2 text-xs text-fg-subtle">
            <li><a href="#" className="hover:text-white transition-colors">Showcase</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Components</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Design Lab</a></li>
          </ul>
        </div>

        {/* STUDIO */}
        <div>
          <h4 className="text-[11px] font-mono tracking-widest text-fg-muted uppercase mb-4">
            STUDIO
          </h4>
          <ul className="space-y-2 text-xs text-fg-subtle">
            <li><a href="#" className="hover:text-white transition-colors">Experiments</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Prototypes</a></li>
          </ul>
        </div>

        {/* COMMUNITY */}
        <div>
          <h4 className="text-[11px] font-mono tracking-widest text-fg-muted uppercase mb-4">
            COMMUNITY
          </h4>
          <ul className="space-y-2 text-xs text-fg-subtle">
            <li><a href="#" className="hover:text-white transition-colors">Discussion</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Events</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Hackathons</a></li>
          </ul>
        </div>

        {/* CONNECT */}
        <div>
          <h4 className="text-[11px] font-mono tracking-widest text-fg-muted uppercase mb-4">
            CONNECT
          </h4>
          <a
            href={`mailto:${contactEmail}`}
            className="text-sm font-bold text-white hover:text-fg-subtle transition-colors inline-flex items-center gap-1"
          >
            <span>{contactEmail}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Lower Crisp White High-Contrast Bar */}
      <div className="w-full bg-surface text-fg px-8 sm:px-14 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand Name */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-black tracking-tight text-fg">
            {brandName}
          </span>
        </div>

        {/* Copyright & Socials */}
        <div className="flex items-center gap-6 text-xs text-fg-body font-medium">
          <span>{copyrightText}</span>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-fg transition-colors">
              <XIcon className="w-3.5 h-3.5" />
            </a>
            <a href="#" className="hover:text-fg transition-colors">
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
