// Ported from MyUILibrary (DualSuccessDarkPricing) onto kit tokens.
import * as React from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "@/lib/icons";

export const DualSuccessDarkPricing: React.FC = () => {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24 max-w-5xl mx-auto px-4 sm:px-6 select-none bg-surface-muted rounded-[36px] border border-line text-fg shadow-xl dark:shadow-2xl transition-colors">
      {/* Background Reticle Grid & Crosshairs Matching Archetype 3 Screenshot */}
      <div
        className="absolute inset-0 opacity-20 dark:opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(100, 116, 139, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(100, 116, 139, 0.25) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Decorative Corner Crosshairs */}
      <div className="absolute top-6 left-6 text-fg-subtle font-mono text-xs">+</div>
      <div className="absolute top-6 right-6 text-fg-subtle font-mono text-xs">+</div>
      <div className="absolute bottom-6 left-6 text-fg-subtle font-mono text-xs">+</div>
      <div className="absolute bottom-6 right-6 text-fg-subtle font-mono text-xs">+</div>

      <div className="relative z-10 space-y-10 max-w-4xl mx-auto text-center">
        {/* Header */}
        <div className="space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-widest text-fg-muted ">
            PRICING
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-fg leading-tight">
            Pricing Based on Your Success
          </h2>
          <p className="text-xs sm:text-sm text-fg-muted max-w-xl mx-auto leading-relaxed">
            We offer a simple price for all our services. We believe that pricing is a critical component of any successful business.
          </p>
        </div>

        {/* 2 Large Side-by-Side Dual Dark Glass Boxes Matching Screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {/* Box 1: Monthly */}
          <div className="relative rounded-3xl p-8 bg-surface/90 backdrop-blur-xl border border-line shadow-md dark:shadow-xl flex flex-col justify-between space-y-6 hover:border-line-strong transition-all group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-fg ">Monthly</h3>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-canvas-subtle text-fg border border-line ">
                  <span className="line-through mr-1 opacity-60">$9.99</span> 15% off
                </span>
              </div>
              <p className="text-xs text-fg-muted ">Best value for growing businesses</p>

              <div className="pt-2 flex items-baseline gap-1">
                <span className="text-4xl sm:text-5xl font-black text-fg tracking-tight">
                  $7.99
                </span>
                <span className="text-xs text-fg-subtle">/ month</span>
              </div>
            </div>

            <Button
              variant="outline"
              size="lg"
              className="w-full rounded-2xl border-line-strong bg-canvas-subtle hover:bg-line text-fg font-bold text-xs shadow-sm dark:shadow-md"
            >
              Start Your Journey
            </Button>
          </div>

          {/* Box 2: Yearly (With Glow & White Button) */}
          <div className="relative rounded-3xl p-8 bg-surface/90 backdrop-blur-xl border-2 border-slate-900 shadow-xl dark:shadow-2xl flex flex-col justify-between space-y-6 hover:border-black transition-all group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-fg ">Yearly</h3>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60">
                  <span className="line-through mr-1 opacity-60">$9.99</span> 25% off
                </span>
              </div>
              <p className="text-xs text-fg-muted ">Unlock savings with an annual commitment</p>

              <div className="pt-2 flex items-baseline gap-1">
                <span className="text-4xl sm:text-5xl font-black text-fg tracking-tight">
                  $6.99
                </span>
                <span className="text-xs text-fg-subtle">/ month</span>
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full rounded-2xl bg-fg hover:bg-fg/85 text-canvas font-bold text-xs shadow-md dark:shadow-xl dark:shadow-white/10"
            >
              Get Started Now
            </Button>
          </div>
        </div>

        {/* Bottom Guarantee Note */}
        <div className="flex items-center justify-center gap-2 text-xs text-fg-muted pt-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
          <span>Access to all features with no hidden fees</span>
        </div>
      </div>
    </section>
  );
};

