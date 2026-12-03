// Ported from MyUILibrary (CheckEmailOtpModal) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Check, Diamond } from "@/lib/icons";

export interface CheckEmailOtpModalProps {
  email?: string;
  title?: string;
  expiryMinutes?: number;
  initialCountdown?: number;
  onVerify?: (code: string) => void;
  onResend?: () => void;
  onBackToSignIn?: () => void;
  className?: string;
}

export const CheckEmailOtpModal: React.FC<CheckEmailOtpModalProps> = ({
  email = 'amara@lumen.co',
  title = 'Check your email',
  expiryMinutes = 10,
  initialCountdown = 22,
  onVerify,
  onResend,
  onBackToSignIn,
  className = '',
}) => {
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(initialCountdown);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Countdown timer for resending code
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const handleDigitChange = (index: number, value: string) => {
    // Only accept numeric
    const cleanVal = value.replace(/\D/g, '');
    if (!cleanVal && value !== '') return;

    const newDigits = [...digits];
    // If pasted multiple digits
    if (cleanVal.length > 1) {
      const pasted = cleanVal.slice(0, 6).split('');
      pasted.forEach((char, i) => {
        if (index + i < 6) {
          newDigits[index + i] = char;
        }
      });
      setDigits(newDigits);
      const nextIndex = Math.min(index + pasted.length, 5);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    newDigits[index] = cleanVal;
    setDigits(newDigits);

    // Auto move to next input
    if (cleanVal && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      // Focus previous input
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const isComplete = digits.every((d) => d !== '');
  const fullCode = digits.join('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isComplete) return;

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsSuccess(true);
      onVerify?.(fullCode);
    }, 800);
  };

  const handleResend = () => {
    if (countdown > 0) return;
    setCountdown(30);
    setDigits(['', '', '', '', '', '']);
    setIsSuccess(false);
    inputRefs.current[0]?.focus();
    onResend?.();
  };

  return (
    <div
      className={`w-full max-w-md mx-auto rounded-3xl bg-surface border border-line text-fg p-8 sm:p-10 flex flex-col items-center text-center shadow-xl dark:shadow-2xl select-none transition-all ${className}`}
    >
      {/* Top Diamond Badge */}
      <div className="w-12 h-12 rounded-2xl bg-canvas-subtle border border-line flex items-center justify-center mb-6 shadow-inner">
        <Diamond className="w-4 h-4 fill-fg text-fg " />
      </div>

      {/* Main Title */}
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-fg mb-3">
        {title}
      </h2>

      {/* Description with Highlighted Email */}
      <p className="text-xs sm:text-sm text-fg-muted max-w-xs leading-relaxed mb-8">
        Enter the 6-digit code we sent to{' '}
        <span className="font-semibold text-fg ">{email}</span>. It expires in{' '}
        {expiryMinutes} minutes.
      </p>

      {/* Form with 6 Split OTP Boxes */}
      <form onSubmit={handleSubmit} className="w-full flex flex-col items-center">
        <div className="flex items-center justify-center gap-2 sm:gap-2.5 mb-8">
          {/* First 3 Digits */}
          {digits.slice(0, 3).map((val, idx) => (
            <input
              key={idx}
              ref={(el) => {
                inputRefs.current[idx] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={val}
              onChange={(e) => handleDigitChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className={`w-11 h-13 sm:w-12 sm:h-14 rounded-2xl bg-surface-muted border text-center text-lg sm:text-xl font-mono font-bold text-fg transition-all outline-none ${
                val
                  ? 'border-line-strong bg-canvas-subtle shadow-sm'
                  : 'border-line hover:border-line-strong focus:border-line-strong focus:bg-surface '
              }`}
            />
          ))}

          {/* Center Hyphen Divider */}
          <span className="text-fg-subtle font-mono text-lg select-none px-0.5">
            —
          </span>

          {/* Last 3 Digits */}
          {digits.slice(3, 6).map((val, idx) => {
            const actualIndex = idx + 3;
            return (
              <input
                key={actualIndex}
                ref={(el) => {
                  inputRefs.current[actualIndex] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={val}
                onChange={(e) => handleDigitChange(actualIndex, e.target.value)}
                onKeyDown={(e) => handleKeyDown(actualIndex, e)}
                className={`w-11 h-13 sm:w-12 sm:h-14 rounded-2xl bg-surface-muted border text-center text-lg sm:text-xl font-mono font-bold text-fg transition-all outline-none ${
                  val
                    ? 'border-line-strong bg-canvas-subtle shadow-sm'
                    : 'border-line hover:border-line-strong focus:border-line-strong focus:bg-surface '
                }`}
              />
            );
          })}
        </div>

        {/* Action Button */}
        <button
          type="submit"
          disabled={!isComplete || isVerifying}
          className={`w-full py-3.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
            isComplete
              ? 'bg-fg text-canvas hover:bg-fg/85 active:scale-[0.98] shadow-lg'
              : 'bg-canvas-subtle text-fg-subtle cursor-not-allowed border border-line '
          }`}
        >
          {isSuccess ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Verified!</span>
            </>
          ) : isVerifying ? (
            <span>Verifying code...</span>
          ) : isComplete ? (
            <span>Verify & Continue</span>
          ) : (
            <span>Enter all 6 digits</span>
          )}
        </button>
      </form>

      {/* Resend Link with Live Countdown */}
      <div className="mt-6 text-xs text-fg-muted ">
        <span>Didn't receive it? </span>
        {countdown > 0 ? (
          <span className="text-fg-subtle font-mono">Resend in {countdown}s</span>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            className="text-fg hover:underline font-semibold cursor-pointer transition-colors"
          >
            Resend code
          </button>
        )}
      </div>

      {/* Back to Sign In */}
      <div className="mt-8 pt-6 border-t border-line w-full flex justify-center">
        <button
          type="button"
          onClick={onBackToSignIn}
          className="inline-flex items-center gap-2 text-xs font-medium text-fg-muted hover:text-fg transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to sign in</span>
        </button>
      </div>
    </div>
  );
};

