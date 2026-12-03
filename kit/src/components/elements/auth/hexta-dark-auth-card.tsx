// Ported from MyUILibrary (HextaDarkAuthCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Eye, EyeOff } from "@/lib/icons";

export interface HextaDarkAuthCardProps {
  brandName?: string;
  onSignIn?: (credentials: { email: string; pass: string }) => void;
  onGoogleSignIn?: () => void;
  onSignUpClick?: () => void;
  className?: string;
}

export const HextaDarkAuthCard: React.FC<HextaDarkAuthCardProps> = ({
  brandName = 'HextaUI',
  onSignIn,
  onGoogleSignIn,
  onSignUpClick,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignIn?.({ email, pass: password });
  };

  return (
    <div
      className={`w-full max-w-sm mx-auto bg-[#13151A] text-white p-7 sm:p-8 rounded-3xl border border-slate-800/80 shadow-2xl select-none ${className}`}
    >
      {/* 1. Logo & Brand Name */}
      <div className="flex flex-col items-center text-center mb-6">
        {/* Spiral Orange Logo Icon */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-600 via-orange-500 to-amber-400 p-[2px] mb-3 shadow-lg shadow-orange-500/20 flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-[#13151A] flex items-center justify-center">
            <svg
              className="w-5 h-5 text-orange-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
              <path d="M2 12h20" />
            </svg>
          </div>
        </div>

        <h2 className="text-lg font-bold tracking-tight text-white">{brandName}</h2>
      </div>

      {/* 2. Credentials Form */}
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full px-4 py-2.5 rounded-xl bg-[#1C1F26] border border-slate-800 text-xs text-white placeholder:text-fg-muted focus:outline-none focus:border-slate-600 transition-colors"
          />
        </div>

        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-4 py-2.5 rounded-xl bg-[#1C1F26] border border-slate-800 text-xs text-white placeholder:text-fg-muted focus:outline-none focus:border-slate-600 transition-colors pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-fg-muted hover:text-fg-subtle transition-colors"
          >
            {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Sign in Button */}
        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-[#262A34] hover:bg-[#2F3440] text-white text-xs font-semibold border border-slate-700/60 transition-all cursor-pointer shadow-md mt-2 active:scale-98"
        >
          Sign in
        </button>

        {/* Continue with Google */}
        <button
          type="button"
          onClick={onGoogleSignIn}
          className="w-full py-2.5 rounded-xl bg-[#181A20] hover:bg-[#20232B] text-slate-200 text-xs font-medium border border-slate-800 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs active:scale-98"
        >
          {/* Google G SVG */}
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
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
          <span>Continue with Google</span>
        </button>
      </form>

      {/* 3. Sign up link */}
      <div className="text-center mt-5">
        <p className="text-[11px] text-fg-subtle">
          Don't have an account?{' '}
          <button
            type="button"
            onClick={onSignUpClick}
            className="text-white hover:underline font-semibold cursor-pointer ml-1"
          >
            Sign up, it's free!
          </button>
        </p>
      </div>

      {/* 4. Social Proof & Avatars Footer */}
      <div className="mt-8 pt-5 border-t border-slate-800/80 text-center">
        <p className="text-[10px] text-fg-subtle mb-2.5">
          Join thousands of developers who are already using {brandName}
        </p>

        <div className="flex items-center justify-center -space-x-2">
          <img
            className="w-6 h-6 rounded-full border border-slate-900 object-cover"
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80"
            alt="Dev 1"
          />
          <img
            className="w-6 h-6 rounded-full border border-slate-900 object-cover"
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80"
            alt="Dev 2"
          />
          <img
            className="w-6 h-6 rounded-full border border-slate-900 object-cover"
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80"
            alt="Dev 3"
          />
          <img
            className="w-6 h-6 rounded-full border border-slate-900 object-cover"
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80"
            alt="Dev 4"
          />
        </div>
      </div>
    </div>
  );
};

