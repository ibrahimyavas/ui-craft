// Ported from MyUILibrary (PaymentDetailsCheckoutCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { CreditCard, ChevronDown,  CheckCircle2 } from "@/lib/icons";

export interface PaymentDetailsCheckoutCardProps {
  title?: string;
  subtitle?: string;
  amount?: number;
  currencySymbol?: string;
  onPay?: (details: {
    name: string;
    cardNumber: string;
    expires: string;
    cvc: string;
    country: string;
  }) => void;
  className?: string;
}

export const PaymentDetailsCheckoutCard: React.FC<PaymentDetailsCheckoutCardProps> = ({
  title = 'Payment details',
  subtitle = 'Enter your card information to complete checkout.',
  amount = 29.0,
  currencySymbol = '$',
  onPay,
  className = '',
}) => {
  const [name, setName] = useState('John Doe');
  const [cardNumber, setCardNumber] = useState('1234 1234 1234 1234');
  const [expires, setExpires] = useState('MM/YY');
  const [cvc, setCvc] = useState('123');
  const [country, setCountry] = useState('United States');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      onPay?.({ name, cardNumber, expires, cvc, country });
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1200);
  };

  return (
    <div
      className={`w-full max-w-sm mx-auto bg-surface p-6 sm:p-7 rounded-3xl border border-line/90 shadow-xl select-none font-sans ${className}`}
    >
      {/* 1. Header */}
      <div className="mb-6">
        <h3 className="text-base sm:text-lg font-bold text-fg tracking-tight">
          {title}
        </h3>
        <p className="text-xs text-fg-muted mt-1 leading-normal">
          {subtitle}
        </p>
      </div>

      {/* 2. Form */}
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {/* Name on card */}
        <div>
          <label className="block text-[11px] font-semibold text-fg mb-1.5">
            Name on card
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-line text-fg placeholder:text-fg-subtle focus:outline-none focus:border-line-strong transition-colors shadow-2xs"
          />
        </div>

        {/* Card number with Credit Card icon */}
        <div>
          <label className="block text-[11px] font-semibold text-fg mb-1.5">
            Card number
          </label>
          <div className="relative">
            <CreditCard className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle pointer-events-none" />
            <input
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              placeholder="1234 1234 1234 1234"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-surface border border-line text-fg placeholder:text-fg-subtle focus:outline-none focus:border-line-strong transition-colors shadow-2xs font-mono"
            />
          </div>
        </div>

        {/* Expires & CVC */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-fg mb-1.5">
              Expires
            </label>
            <input
              type="text"
              value={expires}
              onChange={(e) => setExpires(e.target.value)}
              placeholder="MM/YY"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-line text-fg placeholder:text-fg-subtle focus:outline-none focus:border-line-strong transition-colors shadow-2xs text-center font-mono"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-fg mb-1.5">
              CVC
            </label>
            <input
              type="text"
              value={cvc}
              onChange={(e) => setCvc(e.target.value)}
              placeholder="123"
              maxLength={4}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-line text-fg placeholder:text-fg-subtle focus:outline-none focus:border-line-strong transition-colors shadow-2xs text-center font-mono"
            />
          </div>
        </div>

        {/* Country Select */}
        <div>
          <label className="block text-[11px] font-semibold text-fg mb-1.5">
            Country
          </label>
          <div className="relative">
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full appearance-none px-3.5 py-2.5 rounded-xl bg-surface border border-line text-fg focus:outline-none focus:border-line-strong transition-colors shadow-2xs pr-9 cursor-pointer"
            >
              <option value="United States">United States</option>
              <option value="Turkey">Turkey</option>
              <option value="Germany">Germany</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Canada">Canada</option>
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-fg-subtle pointer-events-none" />
          </div>
        </div>

        {/* 3. Solid Black Checkout Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isProcessing}
            className={`w-full py-3 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all duration-200 cursor-pointer shadow-md active:scale-98 flex items-center justify-center gap-2 ${
              isSuccess
                ? 'bg-emerald-600 text-white'
                : 'bg-fg hover:bg-fg/85 text-canvas '
            }`}
          >
            {isProcessing ? (
              <span className="inline-block animate-spin">⏳</span>
            ) : isSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Ödeme Başarılı!
              </>
            ) : (
              `Pay ${currencySymbol}${amount.toFixed(2)}`
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

