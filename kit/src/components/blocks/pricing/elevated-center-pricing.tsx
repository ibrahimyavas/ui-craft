// Ported from MyUILibrary (ElevatedCenterPricing) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "@/lib/icons";

export const ElevatedCenterPricing: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section className="py-12 lg:py-20 max-w-6xl mx-auto px-4 sm:px-6 select-none">
      {/* Header Matching Archetype 1 Screenshot */}
      <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight">
          Simple, Transparent Pricing
        </h2>
        <p className="text-xs sm:text-sm text-fg-muted ">
          Choose the plan that works for you best. Plans include access to our platform, 14-day free trial, and dedicated support.
        </p>

        {/* Annual Billing Toggle with Switch */}
        <div className="pt-4 flex items-center justify-center gap-3">
          <span className="text-xs font-semibold text-fg-body ">
            Aylık
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
              isAnnual ? 'bg-inverse dark:bg-blue-600' : 'bg-line-strong '
            }`}
          >
            <div
              className={`bg-surface w-4 h-4 rounded-full shadow-md transform transition-transform ${
                isAnnual ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
          <span className="text-xs font-bold text-fg flex items-center gap-1.5">
            <span>Annual billing</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300">
              Save 20%
            </span>
          </span>
        </div>
      </div>

      {/* 3-Card Deck with Elevated / Taller Center Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center max-w-5xl mx-auto">
        {/* 1. Starter Card */}
        <div className="rounded-3xl p-7 bg-surface border border-line/80 shadow-lg flex flex-col justify-between h-[460px]">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-fg-subtle">
              STARTER
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-fg ">
                {isAnnual ? '$40' : '$50'}
              </span>
              <span className="text-xs text-fg-subtle">/ per month</span>
            </div>
            <p className="text-xs text-fg-muted pb-2">Bireysel ve başlangıç projeleri için.</p>

            <ul className="space-y-3 text-xs text-fg-body pt-2 border-t border-line ">
              {['Up to 10 projects', 'Basic analytics', '48-hour support turnaround', 'Limited cloud storage', 'Community support'].map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-fg shrink-0 stroke-[2.5]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button variant="outline" size="md" className="w-full rounded-2xl text-xs font-bold">
            Get Started
          </Button>
        </div>

        {/* 2. Professional Card (Elevated, Taller & Highlighted) */}
        <div className="relative rounded-3xl p-8 bg-surface border-2 border-slate-900 dark:border-blue-500 shadow-2xl flex flex-col justify-between h-[510px] md:-translate-y-2">
          {/* Top Popular Pill Badge */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
            <span className="text-[11px] font-black uppercase tracking-wider px-4 py-1 rounded-full bg-inverse text-white dark:bg-blue-600 shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" /> Popular
            </span>
          </div>

          <div className="space-y-4 pt-1">
            <span className="text-xs font-bold uppercase tracking-wider text-fg dark:text-blue-400">
              PROFESSIONAL
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-black text-fg tracking-tight">
                {isAnnual ? '$79' : '$99'}
              </span>
              <span className="text-xs text-fg-subtle">/ per month</span>
            </div>
            <p className="text-xs text-fg-muted pb-2">Büyüyen ekipler ve ürünler için.</p>

            <ul className="space-y-3 text-xs text-fg pt-2 border-t border-line font-medium">
              {[
                'Unlimited projects',
                'Advanced analytics suite',
                '24-hour support SLA',
                'Full API access & webhooks',
                'Priority support queue',
                'Team collaboration tools',
                'Custom integrations',
              ].map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-inverse dark:bg-blue-500 text-white flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button variant="primary" size="md" className="w-full rounded-2xl bg-inverse hover:bg-inverse text-white dark:bg-blue-600 dark:hover:bg-blue-500 text-xs font-bold shadow-lg">
            Start Free Trial
          </Button>
        </div>

        {/* 3. Enterprise Card */}
        <div className="rounded-3xl p-7 bg-surface border border-line/80 shadow-lg flex flex-col justify-between h-[460px]">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-fg-subtle">
              ENTERPRISE
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-fg ">
                {isAnnual ? '$239' : '$299'}
              </span>
              <span className="text-xs text-fg-subtle">/ per month</span>
            </div>
            <p className="text-xs text-fg-muted pb-2">Büyük organizasyonlar ve özel SLA için.</p>

            <ul className="space-y-3 text-xs text-fg-body pt-2 border-t border-line ">
              {[
                'Everything in Professional',
                'Custom integrations',
                'Dedicated account manager',
                '1-hour support response',
                'Custom cloud deployment',
                'Audit log history',
              ].map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-fg shrink-0 stroke-[2.5]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button variant="outline" size="md" className="w-full rounded-2xl text-xs font-bold">
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  );
};

