// Ported from MyUILibrary (FeatherDevPurpleCardFooter) onto kit tokens.
import * as React from "react";
import { Feather } from "@/lib/icons";

const GithubIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const XIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const DiscordIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

const LinkedinIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export interface FeatherDevPurpleCardFooterProps {
  brandName?: string;
  brandDescription?: string;
  copyrightText?: string;
  className?: string;
}

export const FeatherDevPurpleCardFooter: React.FC<FeatherDevPurpleCardFooterProps> = ({
  brandName = 'FeatherDev',
  brandDescription = 'FeatherDev is a React component library that provides a set of pre-built UI components for building modern web applications. Trusted by over 10,000 companies worldwide.',
  copyrightText = '© 2025 FeatherDev. All rights reserved.',
  className = '',
}) => {
  const columns = [
    {
      title: 'Product',
      links: ['Features', 'Integrations', 'Pricing', 'Updates', 'Roadmap', 'Enterprise'],
    },
    {
      title: 'Company',
      links: ['About Us', 'Careers', 'Contact', 'Press kit', 'Partners'],
    },
    {
      title: 'Resources',
      links: ['Documentation', 'API Reference', 'Help Center', 'Blog'],
    },
  ];

  return (
    <footer
      className={`relative w-full rounded-3xl bg-gradient-to-br from-[#4F46E5] via-[#4338CA] to-[#3730A3] text-white overflow-hidden p-6 sm:p-12 lg:p-16 shadow-2xl select-none flex flex-col justify-between ${className}`}
    >
      {/* Ambient background glow inside the card */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-surface/10 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 text-left">
        {/* Left Column: Brand, Story & Social Pills */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-surface/15 border border-surface/25 flex items-center justify-center text-white backdrop-blur-sm shadow-inner">
                <Feather className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                {brandName}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-indigo-100/80 leading-relaxed font-normal max-w-sm">
              {brandDescription}
            </p>
          </div>

          {/* 4 Circular Social Badges */}
          <div className="mt-8 flex items-center gap-2.5">
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-surface text-indigo-700 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-md"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-surface text-indigo-700 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-md"
            >
              <XIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-surface text-indigo-700 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-md"
            >
              <DiscordIcon className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-surface text-indigo-700 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-md"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right 3 Navigation Columns */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          {columns.map((col, idx) => (
            <div key={idx}>
              <h4 className="text-xs font-bold text-white mb-4 tracking-wide uppercase">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a
                      href="#"
                      className="text-xs text-indigo-100/70 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="relative z-10 pt-12 mt-8 border-t border-surface/10 text-center text-[11px] text-indigo-200/70 font-mono">
        {copyrightText}
      </div>
    </footer>
  );
};
