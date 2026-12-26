// Ported from MyUILibrary (NorthstarEnterpriseSignIn) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ShieldCheck, Eye, EyeOff, ArrowRight, Lock } from "@/lib/icons";

// Google Icon SVG
const GoogleIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.03 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
    />
  </svg>
);

// GitHub Icon SVG
const GithubIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

// Northstar Monogram Logo
const NorthstarLogo = ({ className: _className = 'w-6 h-6' }: { className?: string }) => (
  <div className="w-8 h-8 rounded-xl bg-fg flex items-center justify-center p-1.5 shadow-sm">
    <div className="w-full h-full grid grid-cols-2 gap-0.5">
      <div className="bg-surface rounded-xs" />
      <div className="bg-surface rounded-xs" />
      <div className="bg-surface rounded-xs" />
      <div className="bg-transparent" />
    </div>
  </div>
);

export interface NorthstarEnterpriseSignInProps {
  brandName?: string;
  headline?: string;
  subtitle?: string;
  quote?: string;
  authorName?: string;
  authorRole?: string;
  authorAvatarUrl?: string;
  onSubmit?: (email: string) => void;
  className?: string;
}

export const NorthstarEnterpriseSignIn: React.FC<NorthstarEnterpriseSignInProps> = ({
  brandName = 'Northstar',
  headline = 'Sign in to Northstar',
  subtitle = 'One account for deploys, approvals, and audit trails.',
  quote = '“Access reviews used to eat a week every quarter. Now policy enforces itself at sign-in and the audit trail writes itself.”',
  authorName = 'Maya Okafor',
  authorRole = 'Head of Platform, Arcline',
  authorAvatarUrl = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
  onSubmit,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmit?.(email);
    }, 800);
  };

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-surface border border-line text-fg overflow-hidden shadow-xl dark:shadow-2xl grid grid-cols-1 lg:grid-cols-12 select-none transition-colors ${className}`}
    >
      {/* Left Column: Form Area */}
      <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between text-left">
        <div>
          {/* Top Row: Brand & Need help? */}
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-2.5">
              <NorthstarLogo />
              <span className="font-bold text-sm text-fg tracking-tight">
                {brandName}
              </span>
            </div>

            <a
              href="#"
              className="text-xs text-fg-muted hover:text-fg transition-colors"
            >
              Need help?
            </a>
          </div>

          {/* Headline & Subtitle */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-fg mb-2">
              {headline}
            </h1>
            <p className="text-xs sm:text-sm text-fg-muted leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Social Sign-in Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-surface-muted hover:bg-canvas-subtle border border-line text-xs font-medium text-fg hover:text-fg transition-all cursor-pointer"
            >
              <GoogleIcon />
              <span>Google</span>
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-surface-muted hover:bg-canvas-subtle border border-line text-xs font-medium text-fg hover:text-fg transition-all cursor-pointer"
            >
              <GithubIcon />
              <span>GitHub</span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center mb-6">
            <div className="border-t border-line w-full" />
            <span className="bg-surface px-3 text-[10px] font-mono text-fg-subtle uppercase tracking-widest">
              OR
            </span>
            <div className="border-t border-line w-full" />
          </div>

          {/* Email / Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[11px] font-medium text-fg block mb-1.5">
                Work email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-muted border border-line text-xs text-fg placeholder:text-fg-subtle focus:border-line-strong outline-none transition-colors"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-medium text-fg ">
                  Password
                </label>
                <a
                  href="#"
                  className="text-[11px] text-fg-muted hover:text-fg transition-colors"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-surface-muted border border-line text-xs text-fg placeholder:text-fg-subtle focus:border-line-strong outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-fg-subtle hover:text-fg transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 py-3 rounded-xl bg-fg hover:bg-fg/85 text-canvas active:scale-[0.99] text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <span>{isSubmitting ? 'Signing in...' : 'Sign in'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* New to Northstar */}
          <div className="mt-6 text-center text-xs text-fg-muted ">
            <span>New to {brandName}? </span>
            <a href="#" className="font-semibold text-fg hover:underline">
              Create an account
            </a>
          </div>
        </div>

        {/* Bottom Security Note */}
        <div className="mt-10 pt-6 border-t border-line flex items-center gap-2 text-[11px] text-fg-muted ">
          <ShieldCheck className="w-3.5 h-3.5 text-fg-subtle" />
          <span>Protected by workspace SSO policy and device checks.</span>
        </div>
      </div>

      {/* Right Column: Security Radar Orbit & Testimonial */}
      <div className="lg:col-span-6 bg-inverse text-white border-t lg:border-t-0 lg:border-l border-fg p-8 sm:p-12 lg:p-14 flex flex-col justify-between relative overflow-hidden text-left">
        {/* Radar Concentric Rings in Background */}
        <div className="relative w-full h-80 sm:h-96 flex items-center justify-center select-none pointer-events-none">
          {/* Ring 1 */}
          <div className="absolute w-72 sm:w-84 h-72 sm:h-84 rounded-full border border-fg/60 " />
          {/* Ring 2 */}
          <div className="absolute w-56 sm:w-64 h-56 sm:h-64 rounded-full border border-fg/70 " />
          {/* Ring 3 */}
          <div className="absolute w-36 sm:w-44 h-36 sm:h-44 rounded-full border border-slate-600/80 " />

          {/* Center Glowing Tile */}
          <div className="relative z-10 w-16 h-16 rounded-2xl bg-surface flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.2)]">
            <div className="w-8 h-8 grid grid-cols-2 gap-1">
              <div className="bg-black rounded-xs" />
              <div className="bg-black rounded-xs" />
              <div className="bg-black rounded-xs" />
              <div className="bg-transparent" />
            </div>
          </div>

          {/* Satellite Badge 1: Device trusted */}
          <div className="absolute top-8 sm:top-12 right-10 sm:right-16 z-20 px-3 py-1.5 rounded-full bg-inverse/90 border border-fg text-[10px] font-mono text-slate-200 flex items-center gap-1.5 shadow-lg backdrop-blur-md">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>Device trusted</span>
          </div>

          {/* Satellite Badge 2: SSO enforced */}
          <div className="absolute bottom-10 sm:bottom-14 right-4 sm:right-8 z-20 px-3 py-1.5 rounded-full bg-inverse/90 border border-fg text-[10px] font-mono text-slate-200 flex items-center gap-1.5 shadow-lg backdrop-blur-md">
            <Lock className="w-3 h-3 text-cyan-400" />
            <span>SSO enforced</span>
          </div>
        </div>

        {/* Bottom Testimonial */}
        <div className="relative z-20 pt-6">
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal mb-6">
            {quote}
          </p>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-inverse border border-surface/20">
              {authorAvatarUrl ? (
                <img
                  src={authorAvatarUrl}
                  alt={authorName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs font-bold text-white font-mono">
                  {authorName[0]}
                </div>
              )}
            </div>

            <div>
              <h4 className="text-xs font-bold text-white">{authorName}</h4>
              <p className="text-[11px] text-fg-subtle">{authorRole}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

