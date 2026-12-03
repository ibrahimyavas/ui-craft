// Ported from MyUILibrary (ObsidianGlowPricing) onto kit tokens.
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "@/lib/icons";

export const ObsidianGlowPricing: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 max-w-6xl mx-auto px-4 sm:px-6 select-none bg-surface-muted rounded-[36px] border border-line text-fg shadow-xl dark:shadow-2xl transition-colors">
      {/* Header Matching Archetype 5 Screenshot */}
      <div className="text-center space-y-3 max-w-2xl mx-auto mb-14">
        <h2 className="text-3xl sm:text-5xl font-black text-fg tracking-tight">
          Find the Perfect Plan
        </h2>
        <p className="text-xs sm:text-sm text-fg-muted ">
          Unlock the full power of the platform with the plan built for your team scale.
        </p>
      </div>

      {/* 3 Obsidian High-Contrast Cards with Framed Center Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center max-w-5xl mx-auto">
        {/* Card 1: Starter (Ghost Outline) */}
        <div className="rounded-3xl p-7 bg-surface border border-line shadow-md dark:shadow-none flex flex-col justify-between h-[450px]">
          <div className="space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-fg-muted ">
              Starter
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-fg ">US$50</span>
              <span className="text-xs text-fg-muted "> / mo</span>
            </div>

            <ul className="space-y-3 text-xs text-fg-body pt-4 border-t border-line ">
              {['Up to 5 team members', 'Core design system tools', 'Community support access', 'Standard export pipeline'].map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <Check className="w-3.5 h-3.5 text-fg-subtle shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button variant="outline" size="md" className="w-full rounded-2xl border-line-strong bg-canvas-subtle dark:bg-transparent hover:bg-line text-fg text-xs font-bold">
            Get Started
          </Button>
        </div>

        {/* Card 2: Professional (Framed Glow Box & White Button) */}
        <div className="relative rounded-[28px] p-8 bg-surface border-2 border-slate-900 shadow-2xl shadow-blue-500/10 flex flex-col justify-between h-[500px] md:-translate-y-2">
          {/* Top Pill */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
            <span className="text-[10px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full bg-fg text-canvas shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400 dark:text-amber-500" /> Most Popular
            </span>
          </div>

          <div className="space-y-4 pt-2">
            <span className="text-xs font-mono uppercase tracking-wider text-fg ">
              Professional
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-black text-fg tracking-tight">US$99</span>
              <span className="text-xs text-fg-muted "> / mo</span>
            </div>

            <ul className="space-y-3 text-xs text-fg pt-4 border-t border-line font-medium">
              {[
                'Unlimited active projects',
                'Advanced real-time analytics',
                '24/7 dedicated support SLA',
                'Full API & custom webhooks',
                'Multi-seat collaboration',
              ].map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-fg text-canvas flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button variant="primary" size="md" className="w-full rounded-2xl bg-fg hover:bg-fg/85 text-canvas text-xs font-black shadow-lg shadow-slate-900/10 dark:shadow-white/10">
            Get Started Now
          </Button>
        </div>

        {/* Card 3: Enterprise (Ghost Outline) */}
        <div className="rounded-3xl p-7 bg-surface border border-line shadow-md dark:shadow-none flex flex-col justify-between h-[450px]">
          <div className="space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-fg-muted ">
              Enterprise
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-fg ">US$299</span>
              <span className="text-xs text-fg-muted "> / mo</span>
            </div>

            <ul className="space-y-3 text-xs text-fg-body pt-4 border-t border-line ">
              {['Custom contract terms', 'Dedicated success manager', '99.99% uptime guarantee', 'Custom SSO & SAML'].map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <Check className="w-3.5 h-3.5 text-fg-subtle shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button variant="outline" size="md" className="w-full rounded-2xl border-line-strong bg-canvas-subtle dark:bg-transparent hover:bg-line text-fg text-xs font-bold">
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  );
};

