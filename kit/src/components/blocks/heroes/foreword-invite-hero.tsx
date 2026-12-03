// Ported from MyUILibrary (ForewordInviteHero) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ArrowRight, Check } from "@/lib/icons";

export interface ForewordInviteHeroProps {
  headline?: string;
  description?: string;
  ctaText?: string;
  microcopy?: string;
  onRequestInvite?: (email?: string) => void;
  className?: string;
}

// Stippled Dot Matrix Pattern SVG
const DotMatrixMesh = ({ className = '' }: { className?: string }) => (
  <svg
    className={`w-48 h-full opacity-20 pointer-events-none ${className}`}
    viewBox="0 0 200 600"
    fill="none"
  >
    <defs>
      <pattern id="dot-pattern" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.5" fill="#FFFFFF" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#dot-pattern)" />
  </svg>
);

export const ForewordInviteHero: React.FC<ForewordInviteHeroProps> = ({
  headline = "Say what you really think.",
  description = "Foreword pairs discerning reviewers with unreleased products. Preview what's next, say what you really think, and get paid for the feedback that shapes it.",
  ctaText = 'Request an invite',
  microcopy = 'Invites reviewed weekly · Panelists average $340/mo',
  onRequestInvite,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [showInput, setShowInput] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitted(true);
    onRequestInvite?.(email);
  };

  return (
    <section
      className={`relative w-full max-w-5xl mx-auto rounded-3xl bg-[#090A0D] border border-surface/10 text-white overflow-hidden py-24 sm:py-32 px-6 sm:px-12 flex flex-col items-center text-center shadow-2xl select-none ${className}`}
    >
      {/* Side Dot Matrix Background Textures */}
      <div className="absolute left-0 top-0 bottom-0 overflow-hidden pointer-events-none">
        <DotMatrixMesh className="mask-gradient-to-r" />
      </div>
      <div className="absolute right-0 top-0 bottom-0 overflow-hidden pointer-events-none scale-x-[-1]">
        <DotMatrixMesh className="mask-gradient-to-r" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-white mb-6 leading-[1.15]">
          {headline}
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-fg-subtle leading-relaxed max-w-xl mb-10 font-normal">
          {description}
        </p>

        {/* Action Button or Email Input */}
        {!showInput ? (
          <button
            type="button"
            onClick={() => setShowInput(true)}
            className="px-8 py-3.5 rounded-full bg-surface hover:bg-line active:scale-95 text-fg font-semibold text-xs sm:text-sm transition-all duration-200 shadow-xl cursor-pointer"
          >
            {ctaText}
          </button>
        ) : !isSubmitted ? (
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 w-full max-w-md bg-surface/[0.05] border border-surface/15 p-1.5 rounded-full backdrop-blur-md duration-200"
          >
            <input
              type="email"
              required
              autoFocus
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-transparent px-4 py-2 text-xs sm:text-sm text-white placeholder:text-fg-muted outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-surface text-fg font-semibold text-xs hover:bg-line transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <span>Submit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        ) : (
          <div className="flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-medium duration-200">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Invite requested! We'll review your application soon.</span>
          </div>
        )}

        {/* Microcopy */}
        <p className="mt-8 text-xs text-fg-subtle tracking-wide">
          {microcopy}
        </p>
      </div>
    </section>
  );
};

