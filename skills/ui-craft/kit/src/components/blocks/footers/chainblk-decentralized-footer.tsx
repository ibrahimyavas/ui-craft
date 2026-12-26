// Ported from MyUILibrary (ChainblkDecentralizedFooter) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ArrowRight, Check } from "@/lib/icons";

export interface ChainblkDecentralizedFooterProps {
  headline1?: string;
  headline2?: string;
  newsletterTitle?: string;
  newsletterDisclaimer?: string;
  brandWordmark?: string;
  copyrightText?: string;
  onSubscribe?: (email: string) => void;
  className?: string;
}

export const ChainblkDecentralizedFooter: React.FC<ChainblkDecentralizedFooterProps> = ({
  headline1 = 'Decentralized finance.',
  headline2 = 'One block at a time.',
  newsletterTitle = 'Stay updated on protocol developments.',
  newsletterDisclaimer = '*By completing this form you are signing up to receive our emails and can unsubscribe at any time.',
  brandWordmark = 'Chainblk',
  copyrightText = '© 2024 Chainblk Protocol • Privacy Policy • Terms of Service',
  onSubscribe,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    onSubscribe?.(email);
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 3000);
  };

  const linkGroups = [
    {
      title: 'Support',
      links: ['Documentation', 'Developers'],
    },
    {
      title: 'Ecosystem',
      links: ['Whitepaper', 'Roadmap', 'Tokenomics', 'Community'],
    },
    {
      title: 'Developers',
      links: ['API Access', 'SDK'],
    },
    {
      title: 'Resources',
      links: ['Security Audit', 'Terms of Service', 'Bug Bounty'],
    },
  ];

  return (
    <footer
      className={`relative w-full rounded-3xl bg-[#08090C] border border-surface/10 text-white overflow-hidden p-6 sm:p-12 lg:p-16 shadow-2xl select-none flex flex-col justify-between ${className}`}
    >
      {/* Top Giant Headline */}
      <div className="text-left pb-12 border-b border-surface/10">
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          <span className="block">{headline1}</span>
          <span className="block text-slate-200">{headline2}</span>
        </h2>
      </div>

      {/* Middle Content: Newsletter & 4 Link Columns */}
      <div className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 text-left">
        {/* Left Newsletter Input */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <p className="text-xs sm:text-sm font-semibold text-fg-subtle mb-3">
            {newsletterTitle}
          </p>

          <form onSubmit={handleSubscribe} className="relative flex items-center max-w-sm">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full pl-4 pr-12 py-2.5 rounded-full bg-surface/[0.04] border border-surface/10 text-xs text-white placeholder:text-fg-muted focus:border-surface/30 outline-none transition-all"
            />
            <button
              type="submit"
              className="absolute right-1 w-8 h-8 rounded-full bg-surface text-fg flex items-center justify-center hover:bg-line active:scale-95 transition-all cursor-pointer"
            >
              {subscribed ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <ArrowRight className="w-3.5 h-3.5" />}
            </button>
          </form>

          <p className="mt-3 text-[10px] text-fg-muted leading-normal max-w-xs">
            {newsletterDisclaimer}
          </p>
        </div>

        {/* Right 4 Link Columns */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {linkGroups.map((group, idx) => (
            <div key={idx}>
              <h4 className="text-xs font-bold text-fg-subtle mb-3 tracking-wide">
                {group.title}
              </h4>
              <ul className="space-y-2 text-xs text-fg-subtle">
                {group.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Large Chainblk Wordmark */}
      <div className="pt-8 border-t border-surface/10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-left">
        <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          {brandWordmark}
        </h3>
        <p className="text-[11px] text-fg-muted font-mono">
          {copyrightText}
        </p>
      </div>
    </footer>
  );
};

