// Ported from MyUILibrary (SignInAuthCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  LogIn,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Check,
  X } from "@/lib/icons";

export interface SignInAuthCardProps {
  title?: string;
  subtitle?: string;
  emailPlaceholder?: string;
  passwordPlaceholder?: string;
  rememberMeLabel?: string;
  forgotPasswordLabel?: string;
  submitButtonText?: string;
  socialDividerText?: string;
  showSocialAuth?: boolean;
  showRememberMe?: boolean;
  showForgotPassword?: boolean;
  onSignIn?: (data: { email: string; password: string; rememberMe: boolean }) => void;
  onForgotPassword?: () => void;
  onSocialLogin?: (provider: 'google' | 'facebook' | 'apple') => void;
  standalone?: boolean;
  onClose?: () => void;
  className?: string;
}

export const SignInAuthCard: React.FC<SignInAuthCardProps> = ({
  title = 'Sign in with email',
  subtitle = 'Make a new doc to bring your words, data, and teams together. For free',
  emailPlaceholder = 'Email',
  passwordPlaceholder = 'Password',
  rememberMeLabel = 'Beni hatırla',
  forgotPasswordLabel = 'Forgot password?',
  submitButtonText = 'Get Started',
  socialDividerText = 'Or sign in with',
  showSocialAuth = true,
  showRememberMe = true,
  showForgotPassword = true,
  onSignIn,
  onForgotPassword,
  onSocialLogin,
  standalone = true,
  onClose,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      onSignIn?.({ email, password, rememberMe });
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1200);
  };

  const cardContent = (
    <div
      className={`relative w-full max-w-sm bg-surface border border-line/90 rounded-3xl p-7 sm:p-8 shadow-2xl space-y-6 select-none ${className}`}
    >
      {/* Optional Close Button if modal */}
      {!standalone && onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-fg-subtle hover:text-fg hover:bg-canvas-subtle transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}

      {/* 1. TOP FLOATING ICON BADGE (Görseldeki Üst Giriş İkonu) */}
      <div className="flex justify-center">
        <div className="w-12 h-12 rounded-2xl bg-surface border border-line shadow-lg flex items-center justify-center text-fg group hover:scale-105 transition-transform">
          <LogIn className="w-5 h-5 ml-0.5" />
        </div>
      </div>

      {/* 2. HEADER: Title & Subtitle */}
      <div className="text-center space-y-1.5">
        <h3 className="text-xl font-bold tracking-tight text-fg ">
          {title}
        </h3>
        <p className="text-xs text-fg-muted leading-relaxed px-2">
          {subtitle}
        </p>
      </div>

      {/* 3. INPUT FORM */}
      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Email Input */}
        <div className="relative">
          <Mail className="w-4 h-4 text-fg-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={emailPlaceholder}
            required
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-line bg-surface-muted/70 text-fg placeholder:text-fg-subtle focus:outline-none focus:ring-2 focus:ring-slate-900 transition-all"
          />
        </div>

        {/* Password Input */}
        <div className="relative">
          <Lock className="w-4 h-4 text-fg-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={passwordPlaceholder}
            required
            className="w-full pl-10 pr-10 py-2.5 text-xs rounded-xl border border-line bg-surface-muted/70 text-fg placeholder:text-fg-subtle focus:outline-none focus:ring-2 focus:ring-slate-900 transition-all"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-fg-subtle hover:text-fg-body cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        {/* REMEMBER ME & FORGOT PASSWORD (Kullanıcının İstediği Beni Hatırla Seçeneği) */}
        {(showRememberMe || showForgotPassword) && (
          <div className="flex items-center justify-between pt-1 text-[11px]">
            {/* Remember Me Checkbox */}
            {showRememberMe ? (
              <label className="flex items-center gap-2 text-fg-body cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 rounded-sm text-fg border-line-strong focus:ring-0 cursor-pointer accent-slate-950 "
                />
                <span className="font-medium">{rememberMeLabel}</span>
              </label>
            ) : <div />}

            {/* Forgot Password Link */}
            {showForgotPassword && (
              <button
                type="button"
                onClick={onForgotPassword || (() => alert('Şifre sıfırlama e-postası gönderildi'))}
                className="text-fg-muted hover:text-fg font-medium hover:underline cursor-pointer"
              >
                {forgotPasswordLabel}
              </button>
            )}
          </div>
        )}

        {/* Primary Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 rounded-xl bg-[#131B2E] hover:bg-[#1C263F] text-white text-xs font-bold transition-all shadow-md active:scale-98 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
        >
          {isLoading ? (
            <>
              <span className="w-3.5 h-3.5 border-2 border-surface/40 border-t-surface rounded-full animate-spin" />
              <span>Giriş Yapılıyor...</span>
            </>
          ) : isSuccess ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Başarıyla Giriş Yapıldı!</span>
            </>
          ) : (
            <span>{submitButtonText}</span>
          )}
        </button>
      </form>

      {/* 4. SOCIAL LOGIN DIVIDER (Görseldeki Alt Sosyal Butonlar) */}
      {showSocialAuth && (
        <div className="space-y-4 pt-1">
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-line " />
            </div>
            <span className="relative px-3 bg-surface text-[10px] uppercase font-mono tracking-wider text-fg-subtle">
              {socialDividerText}
            </span>
          </div>

          {/* 3 Social Buttons: Google, Facebook, Apple */}
          <div className="grid grid-cols-3 gap-2.5">
            {/* Google */}
            <button
              type="button"
              onClick={() => onSocialLogin?.('google')}
              className="flex items-center justify-center py-2 rounded-xl border border-line bg-surface hover:bg-surface-muted transition-all shadow-2xs hover:scale-102 cursor-pointer"
              title="Google ile Giriş"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
            </button>

            {/* Facebook */}
            <button
              type="button"
              onClick={() => onSocialLogin?.('facebook')}
              className="flex items-center justify-center py-2 rounded-xl border border-line bg-surface hover:bg-surface-muted transition-all shadow-2xs hover:scale-102 cursor-pointer"
              title="Facebook ile Giriş"
            >
              <svg className="w-4 h-4 text-[#1877F2] fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </button>

            {/* Apple */}
            <button
              type="button"
              onClick={() => onSocialLogin?.('apple')}
              className="flex items-center justify-center py-2 rounded-xl border border-line bg-surface hover:bg-surface-muted transition-all shadow-2xs hover:scale-102 cursor-pointer"
              title="Apple ile Giriş"
            >
              <svg className="w-4 h-4 text-fg fill-current" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.75 1.04-1.8 1.01-2.87-.96.04-2.13.64-2.79 1.41-.58.68-1.1 1.76-1.01 2.8 1.08.08 2.18-.59 2.79-1.34z" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );

  if (standalone) {
    return cardContent;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      {cardContent}
    </div>
  );
};

