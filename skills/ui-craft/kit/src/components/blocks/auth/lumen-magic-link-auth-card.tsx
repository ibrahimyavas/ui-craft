// Ported from MyUILibrary (LumenMagicLinkAuthCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Diamond, Check } from "@/lib/icons";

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

export interface LumenMagicLinkAuthCardProps {
  brandName?: string;
  headline?: string;
  subtitle?: string;
  defaultEmail?: string;
  onSendMagicLink?: (email: string) => void;
  onGoogleClick?: () => void;
  onGithubClick?: () => void;
  onCreateAccountClick?: () => void;
  className?: string;
}

export const LumenMagicLinkAuthCard: React.FC<LumenMagicLinkAuthCardProps> = ({
  brandName = 'Lumen',
  headline = 'Sign in to Lumen',
  subtitle = "We'll email you a magic link. No password needed.",
  defaultEmail = '',
  onSendMagicLink,
  onGoogleClick,
  onGithubClick,
  onCreateAccountClick,
  className = '',
}) => {
  const [email, setEmail] = useState(defaultEmail);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      onSendMagicLink?.(email);
    }, 750);
  };

  return (
    <div className={`w-full max-w-md mx-auto flex flex-col items-center select-none ${className}`}>
      {/* Main Card */}
      <div className="w-full rounded-3xl bg-surface border border-line p-8 sm:p-10 text-fg shadow-xl dark:shadow-2xl flex flex-col transition-colors">
        {/* Top Diamond Monogram */}
        <div className="w-11 h-11 rounded-2xl bg-canvas-subtle border border-line flex items-center justify-center mb-6 shadow-inner mx-auto">
          <Diamond className="w-4 h-4 fill-fg text-fg " />
        </div>

        {/* Title & Subtitle */}
        <div className="text-center mb-7">
          <h2 className="text-2xl font-bold tracking-tight text-fg mb-2">
            {headline}
          </h2>
          <p className="text-xs sm:text-sm text-fg-muted max-w-xs mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="text-left">
            <label className="text-[11px] font-medium text-fg block mb-1.5">
              Email address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (isSent) setIsSent(false);
              }}
              placeholder="you@company.com"
              className="w-full px-4 py-3 rounded-2xl bg-surface-muted border border-line text-xs sm:text-sm text-fg placeholder:text-fg-subtle focus:border-line-strong outline-none transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={isSending || !email}
            className={`w-full py-3.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
              isSent
                ? 'bg-emerald-500 text-white shadow-lg'
                : 'bg-fg text-canvas hover:bg-fg/85 active:scale-[0.99] shadow-md'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isSent ? (
              <>
                <Check className="w-4 h-4" />
                <span>Magic link sent! Check your inbox</span>
              </>
            ) : isSending ? (
              <span>Sending magic link...</span>
            ) : (
              <span>Send magic link</span>
            )}
          </button>
        </form>

        {/* OR Divider */}
        <div className="relative flex items-center justify-center my-6">
          <div className="border-t border-line w-full" />
          <span className="bg-surface px-3 text-[10px] font-mono text-fg-subtle uppercase tracking-widest">
            OR
          </span>
          <div className="border-t border-line w-full" />
        </div>

        {/* Social SSO Buttons (Full-Width) */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={onGoogleClick}
            className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-2xl bg-surface-muted hover:bg-canvas-subtle border border-line text-xs font-medium text-fg transition-all cursor-pointer active:scale-[0.99]"
          >
            <GoogleIcon />
            <span>Continue with Google</span>
          </button>

          <button
            type="button"
            onClick={onGithubClick}
            className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-2xl bg-surface-muted hover:bg-canvas-subtle border border-line text-xs font-medium text-fg transition-all cursor-pointer active:scale-[0.99]"
          >
            <GithubIcon />
            <span>Continue with GitHub</span>
          </button>
        </div>
      </div>

      {/* External Footer Underneath Card */}
      <div className="mt-8 text-center space-y-2">
        <p className="text-xs text-fg-muted ">
          New to {brandName}?{' '}
          <button
            type="button"
            onClick={onCreateAccountClick}
            className="font-semibold text-fg hover:underline cursor-pointer"
          >
            Create an account
          </button>
        </p>

        <p className="text-[11px] text-fg-subtle ">
          By continuing, you agree to our{' '}
          <a href="#" className="underline hover:text-fg ">
            Terms
          </a>{' '}
          and{' '}
          <a href="#" className="underline hover:text-fg ">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  );
};
