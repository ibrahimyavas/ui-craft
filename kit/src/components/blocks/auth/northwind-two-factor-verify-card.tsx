// Ported from MyUILibrary (NorthwindTwoFactorVerifyCard) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { ShieldCheck, ArrowLeft } from "@/lib/icons";

export interface NorthwindTwoFactorVerifyCardProps {
  title?: string;
  description?: string;
  phoneSuffix?: string;
  countdownInitial?: number;
  className?: string;
  onVerify?: (code: string) => void;
  onResend?: () => void;
  onUseRecoveryCode?: () => void;
  onBackToSignIn?: () => void;
}

export const NorthwindTwoFactorVerifyCard: React.FC<NorthwindTwoFactorVerifyCardProps> = ({
  title = 'Verify it is you',
  description,
  phoneSuffix = '4417',
  countdownInitial = 24,
  className = '',
  onVerify,
  onResend,
  onUseRecoveryCode,
  onBackToSignIn,
}) => {
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState<number>(countdownInitial);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleDigitChange = (index: number, value: string) => {
    // Handle pasting multi-character string
    if (value.length > 1) {
      const cleaned = value.replace(/\D/g, '').slice(0, 6);
      const newDigits = [...digits];
      for (let i = 0; i < 6; i++) {
        newDigits[i] = cleaned[i] || '';
      }
      setDigits(newDigits);
      const nextIdx = Math.min(cleaned.length, 5);
      inputRefs.current[nextIdx]?.focus();
      return;
    }

    const val = value.slice(-1).replace(/\D/g, '');
    const newDigits = [...digits];
    newDigits[index] = val;
    setDigits(newDigits);

    if (val && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const newDigits = [...digits];
    for (let i = 0; i < 6; i++) {
      newDigits[i] = pasted[i] || '';
    }
    setDigits(newDigits);
    const nextIdx = Math.min(pasted.length, 5);
    inputRefs.current[nextIdx]?.focus();
  };

  const fullCode = digits.join('');
  const isComplete = fullCode.length === 6;

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (isComplete) {
      onVerify?.(fullCode);
    }
  };

  const handleResendClick = () => {
    if (countdown === 0) {
      setCountdown(countdownInitial);
      onResend?.();
    }
  };

  const formatCountdown = () => {
    const mins = Math.floor(countdown / 60);
    const secs = countdown % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className={`w-full max-w-md mx-auto space-y-5 font-sans text-left ${className}`}>
      <div className="w-full rounded-2xl bg-surface border border-line p-6 sm:p-8 shadow-xl dark:shadow-2xl space-y-6 select-none transition-colors">
        {/* Shield Icon Box */}
        <div className="w-10 h-10 rounded-xl bg-canvas-subtle border border-line flex items-center justify-center text-fg shadow-sm transition-colors">
          <ShieldCheck className="w-5 h-5 text-fg " />
        </div>

        {/* Heading & Subtitle */}
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-fg tracking-tight">{title}</h2>
          <p className="text-xs text-fg-muted leading-relaxed">
            {description || `We sent a six-digit code to the phone ending ${phoneSuffix}.`}
          </p>
        </div>

        {/* 6-Digit OTP Form */}
        <form onSubmit={handleVerify} className="space-y-4">
          <div className="flex items-center justify-between gap-1.5 sm:gap-2">
            {/* First 3 Digits */}
            {digits.slice(0, 3).map((d, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  inputRefs.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                value={d}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                onPaste={handlePaste}
                className="w-11 h-12 sm:w-12 sm:h-13 rounded-xl bg-surface-muted border border-line text-center text-lg sm:text-xl font-bold text-fg focus:outline-none focus:border-line-strong focus:ring-1 focus:ring-line-strong transition-all shadow-inner"
              />
            ))}

            {/* Separator Dash */}
            <div className="text-fg-subtle font-bold px-0.5 select-none">—</div>

            {/* Next 3 Digits */}
            {digits.slice(3, 6).map((d, idx) => {
              const actualIdx = idx + 3;
              return (
                <input
                  key={actualIdx}
                  ref={(el) => {
                    inputRefs.current[actualIdx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  value={d}
                  onChange={(e) => handleDigitChange(actualIdx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(actualIdx, e)}
                  onPaste={handlePaste}
                  className="w-11 h-12 sm:w-12 sm:h-13 rounded-xl bg-surface-muted border border-line text-center text-lg sm:text-xl font-bold text-fg focus:outline-none focus:border-line-strong focus:ring-1 focus:ring-line-strong transition-all shadow-inner"
                />
              );
            })}
          </div>

          {/* Paste Caption */}
          <p className="text-[11px] text-fg-muted text-left">
            Paste the whole code and it fills every box.
          </p>

          {/* Verify Action Button */}
          <button
            type="submit"
            disabled={!isComplete}
            className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold shadow-md transition-all active:scale-[0.99] cursor-pointer mt-2 ${
              isComplete
                ? 'bg-fg text-canvas hover:bg-fg/85 '
                : 'bg-line text-fg-subtle cursor-not-allowed'
            }`}
          >
            Verify and continue
          </button>
        </form>

        {/* Resend & Recovery Actions */}
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            disabled={countdown > 0}
            onClick={handleResendClick}
            className={`px-3 py-1.5 rounded-lg bg-canvas-subtle border border-line text-xs font-medium transition-colors ${
              countdown > 0
                ? 'text-fg-subtle cursor-not-allowed'
                : 'text-fg hover:text-fg hover:border-line-strong cursor-pointer'
            }`}
          >
            {countdown > 0 ? `Resend in ${formatCountdown()}` : 'Resend code'}
          </button>

          <button
            type="button"
            onClick={onUseRecoveryCode}
            className="text-xs text-fg-muted hover:text-fg underline underline-offset-4 transition-colors cursor-pointer"
          >
            Use a recovery code
          </button>
        </div>
      </div>

      {/* Back to Sign In Link */}
      <div className="text-center">
        <button
          type="button"
          onClick={onBackToSignIn}
          className="inline-flex items-center gap-1.5 text-xs text-fg-muted hover:text-fg transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to sign in
        </button>
      </div>
    </div>
  );
};

// Convenient Aliases
export const TwoFactorOtpVerification = NorthwindTwoFactorVerifyCard;
export const SmsSecurityVerifyCard = NorthwindTwoFactorVerifyCard;
