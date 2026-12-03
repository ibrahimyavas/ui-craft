// Ported from MyUILibrary (NorthwindSignInCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Eye, EyeOff } from "@/lib/icons";

export interface NorthwindSignInCardProps {
  brandName?: string;
  title?: string;
  subtitle?: string;
  defaultEmail?: string;
  className?: string;
  onSubmit?: (data: { email: string; password: string }) => void;
  onForgotPassword?: () => void;
  onCreateAccount?: () => void;
  onSocialAuth?: (provider: 'Google' | 'Apple' | 'GitHub') => void;
}

export const NorthwindSignInCard: React.FC<NorthwindSignInCardProps> = ({
  brandName = 'Northwind',
  title = 'Sign in',
  subtitle = 'Use your Northwind account to continue.',
  defaultEmail = 'dana.whitfield@northwind.com',
  className = '',
  onSubmit,
  onForgotPassword,
  onCreateAccount,
  onSocialAuth,
}) => {
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.({ email, password });
  };

  return (
    <div className={`w-full max-w-md mx-auto space-y-6 font-sans text-left ${className}`}>
      <div className="w-full rounded-2xl bg-surface border border-line p-6 sm:p-8 shadow-xl dark:shadow-2xl space-y-6 select-none transition-colors">
        {/* Brand Logo Header */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-fg text-canvas flex items-center justify-center font-black text-sm tracking-tighter shadow-sm transition-colors">
            N
          </div>
          <span className="text-sm font-bold text-fg tracking-tight">{brandName}</span>
        </div>

        {/* Heading & Subtitle */}
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-fg tracking-tight">{title}</h2>
          <p className="text-xs text-fg-muted ">{subtitle}</p>
        </div>

        {/* Sign In Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Work Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-fg block">Work email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-muted border border-line text-xs sm:text-sm text-fg placeholder-fg-subtle focus:outline-none focus:border-line-strong transition-all shadow-inner"
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-fg ">Password</label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-xs text-fg-muted hover:text-fg transition-colors cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-surface-muted border border-line text-xs sm:text-sm text-fg placeholder-fg-subtle focus:outline-none focus:border-line-strong transition-all shadow-inner"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-fg-subtle hover:text-fg cursor-pointer"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Sign In Submit Button */}
          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-fg hover:bg-fg/85 text-canvas text-xs sm:text-sm font-bold shadow-md transition-all active:scale-[0.99] cursor-pointer mt-1"
          >
            Sign in
          </button>
        </form>

        {/* Or continue with Divider */}
        <div className="relative flex items-center justify-center">
          <div className="w-full border-t border-line " />
          <span className="bg-surface px-3 text-[11px] text-fg-subtle uppercase tracking-wider shrink-0 transition-colors">
            Or continue with
          </span>
        </div>

        {/* Social Auth Providers */}
        <div className="grid grid-cols-3 gap-2.5">
          {/* Google */}
          <button
            type="button"
            onClick={() => onSocialAuth?.('Google')}
            className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-surface-muted hover:bg-canvas-subtle border border-line text-xs font-semibold text-fg hover:text-fg transition-all cursor-pointer shadow-xs"
          >
            <span className="font-bold font-sans">G</span>
            <span>Google</span>
          </button>

          {/* Apple */}
          <button
            type="button"
            onClick={() => onSocialAuth?.('Apple')}
            className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-surface-muted hover:bg-canvas-subtle border border-line text-xs font-semibold text-fg hover:text-fg transition-all cursor-pointer shadow-xs"
          >
            <span className="text-sm"></span>
            <span>Apple</span>
          </button>

          {/* GitHub */}
          <button
            type="button"
            onClick={() => onSocialAuth?.('GitHub')}
            className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-surface-muted hover:bg-canvas-subtle border border-line text-xs font-semibold text-fg hover:text-fg transition-all cursor-pointer shadow-xs"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <span>GitHub</span>
          </button>
        </div>
      </div>

      {/* New to Northwind Footer */}
      <div className="text-center text-xs text-fg-muted ">
        New to {brandName}?{' '}
        <button
          type="button"
          onClick={onCreateAccount}
          className="text-fg font-semibold underline underline-offset-4 hover:text-fg transition-colors cursor-pointer"
        >
          Create an account
        </button>
      </div>
    </div>
  );
};

// Convenient Aliases
export const EnterpriseLoginCard = NorthwindSignInCard;
export const MinimalistAuthForm = NorthwindSignInCard;
