// Ported from MyUILibrary (FourColumnTierPricing) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Flame } from "@/lib/icons";

export const FourColumnTierPricing: React.FC = () => {
  const [period, setPeriod] = useState<'monthly' | 'yearly' | 'lifetime'>('monthly');

  return (
    <section className="py-12 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 select-none">
      {/* Header Matching Archetype 2 Screenshot */}
      <div className="text-center space-y-4 max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight">
          Simple Pricing
        </h2>
        <p className="text-xs sm:text-sm text-fg-muted ">
          Transparent and flexible tiers designed to grow with your needs.
        </p>

        {/* 3-Pill Period Switcher [Monthly | Yearly | Lifetime] */}
        <div className="pt-2 flex justify-center">
          <div className="inline-flex p-1 bg-canvas-subtle rounded-full border border-line text-xs font-bold">
            {(['monthly', 'yearly', 'lifetime'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-4 py-1.5 rounded-full capitalize transition-all ${
                  period === p
                    ? 'bg-surface text-fg shadow-xs font-black'
                    : 'text-fg-muted hover:text-fg '
                }`}
              >
                {p === 'monthly' ? 'Monthly' : p === 'yearly' ? 'Yearly' : 'Lifetime'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4-Column Grid with Distinct Dark Enterprise Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {/* Card 1: Individual (Free) */}
        <div className="rounded-3xl p-6 bg-surface border border-line/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold text-fg-subtle uppercase tracking-wider">
              Individual
            </span>
            <div>
              <span className="text-3xl font-black text-fg ">Free</span>
              <p className="text-[11px] text-fg-subtle mt-0.5">Free for individuals</p>
            </div>
            <ul className="space-y-2.5 text-xs text-fg-body pt-3 border-t border-line ">
              {['1 active project', 'Community access', 'Standard export format', '500 MB cloud storage', 'Self-serve docs'].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-fg shrink-0 stroke-[2.5]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <Button variant="outline" size="sm" className="w-full mt-6 rounded-xl text-xs font-bold">
            Get Started
          </Button>
        </div>

        {/* Card 2: Starter ($50 - Most Popular) */}
        <div className="relative rounded-3xl p-6 bg-surface border-2 border-slate-900 dark:border-blue-500 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-fg dark:text-blue-400 uppercase tracking-wider">
                Starter
              </span>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 flex items-center gap-1">
                <Flame className="w-3 h-3 text-amber-500 fill-amber-500" /> Most Popular
              </span>
            </div>
            <div>
              <span className="text-3xl font-black text-fg ">
                {period === 'lifetime' ? '$390' : period === 'yearly' ? '$40' : '$50'}
              </span>
              <p className="text-[11px] text-fg-subtle mt-0.5">For individuals & startups</p>
            </div>
            <ul className="space-y-2.5 text-xs text-fg pt-3 border-t border-line font-medium">
              {['Up to 10 active projects', 'Priority email support', 'Advanced design tools', 'Unlimited storage', 'Team workspace'].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 stroke-[3]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <Button variant="primary" size="sm" className="w-full mt-6 rounded-xl bg-inverse text-white dark:bg-blue-600 text-xs font-bold shadow-md">
            Get Started
          </Button>
        </div>

        {/* Card 3: Organization ($120) */}
        <div className="rounded-3xl p-6 bg-surface border border-line/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold text-fg-subtle uppercase tracking-wider">
              Organization
            </span>
            <div>
              <span className="text-3xl font-black text-fg ">
                {period === 'lifetime' ? '$890' : period === 'yearly' ? '$99' : '$120'}
              </span>
              <p className="text-[11px] text-fg-subtle mt-0.5">For fast-scaling teams</p>
            </div>
            <ul className="space-y-2.5 text-xs text-fg-body pt-3 border-t border-line ">
              {['Unlimited team members', 'Custom permissions', 'Audit log export', '99.9% Uptime SLA', 'Dedicated channels'].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-fg shrink-0 stroke-[2.5]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <Button variant="outline" size="sm" className="w-full mt-6 rounded-xl text-xs font-bold">
            Get Started
          </Button>
        </div>

        {/* Card 4: Enterprise (Distinct Solid Dark Pitch-Black Card) */}
        <div className="rounded-3xl p-6 bg-[#0B0F19] text-white border border-slate-800 shadow-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold text-fg-subtle uppercase tracking-wider">
              Enterprise
            </span>
            <div>
              <span className="text-3xl font-black text-white">Custom</span>
              <p className="text-[11px] text-fg-subtle mt-0.5">For global organizations</p>
            </div>
            <ul className="space-y-2.5 text-xs text-fg-subtle pt-3 border-t border-slate-800">
              {['Everything in Organization', 'Dedicated account manager', 'Custom contract & invoicing', 'Custom SLA & SAML SSO', 'On-premise deployment'].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[3]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <Button variant="outline" size="sm" className="w-full mt-6 rounded-xl bg-surface hover:bg-canvas-subtle text-fg text-xs font-bold shadow-md border-0">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
};

