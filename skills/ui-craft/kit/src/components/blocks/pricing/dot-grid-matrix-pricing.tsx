// Ported from MyUILibrary (DotGridMatrixPricing) onto kit tokens.
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "@/lib/icons";

export const DotGridMatrixPricing: React.FC = () => {
  return (
    <section
      className="py-12 lg:py-20 max-w-6xl mx-auto px-4 sm:px-6 select-none rounded-[32px] border border-line/80 bg-surface shadow-xl"
      style={{
        backgroundImage:
          'radial-gradient(circle, rgba(148, 163, 184, 0.25) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      {/* Header Matching Archetype 4 Screenshot */}
      <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
        <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-canvas-subtle text-fg-body border border-line ">
          PLANS & PRICING
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight">
          Prices that make sense!
        </h2>
        <p className="text-xs sm:text-sm text-fg-muted ">
          Managing your code should be joy, not a headache.
        </p>
      </div>

      {/* 3-Column Plan Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8 text-center md:text-left">
        {/* Startup */}
        <div className="space-y-4 p-6 rounded-2xl bg-surface/80 backdrop-blur-md border border-line/60 ">
          <span className="text-xs font-bold text-fg ">Startup</span>
          <p className="text-xs text-fg-subtle">Designed to give small teams total control to develop & scale.</p>
          <div className="pt-1">
            <span className="text-3xl font-black text-fg ">$60</span>
            <span className="text-xs text-fg-subtle"> / month</span>
          </div>
          <button className="text-xs font-bold text-fg hover:text-blue-600 flex items-center gap-1">
            <span>Select</span> <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Growth (Highlighted with Dark Solid Pill Button) */}
        <div className="space-y-4 p-6 rounded-2xl bg-surface backdrop-blur-md border-2 border-slate-900 dark:border-blue-500 shadow-xl">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Growth</span>
          <p className="text-xs text-fg-muted ">For growing teams that need custom workflows and scale.</p>
          <div className="pt-1">
            <span className="text-3xl font-black text-fg ">$40</span>
            <span className="text-xs text-fg-subtle"> / month</span>
          </div>
          <Button size="sm" variant="primary" className="w-full rounded-full bg-inverse hover:bg-inverse text-white dark:bg-blue-600 text-xs font-bold shadow-md">
            Try Free →
          </Button>
        </div>

        {/* Enterprise */}
        <div className="space-y-4 p-6 rounded-2xl bg-surface/80 backdrop-blur-md border border-line/60 ">
          <span className="text-xs font-bold text-fg ">Enterprise</span>
          <p className="text-xs text-fg-subtle">For global brands needing bespoke security and limits.</p>
          <div className="pt-1">
            <span className="text-3xl font-black text-fg ">$40</span>
            <span className="text-xs text-fg-subtle"> / month</span>
          </div>
          <button className="text-xs font-bold text-fg hover:text-blue-600 flex items-center gap-1">
            <span>Contact Us</span> <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Feature Matrix Table beneath */}
      <div className="max-w-4xl mx-auto overflow-x-auto">
        <table className="w-full text-xs text-left border-t border-dashed border-line ">
          <tbody className="divide-y divide-dashed divide-line ">
            {[
              { feat: 'Unlimited repositories', s: true, g: true, e: true },
              { feat: 'Cloud compute nodes', s: '4 nodes', g: '16 nodes', e: 'Dedicated' },
              { feat: 'Granular team access control', s: false, g: true, e: true },
              { feat: 'Custom integrations', s: false, g: true, e: true },
              { feat: 'SLA Uptime Support', s: '99.5%', g: '99.9%', e: '99.99%' },
            ].map((row) => (
              <tr key={row.feat} className="hover:bg-surface-muted/50 ">
                <td className="py-3 px-4 font-semibold text-fg w-2/5">
                  {row.feat}
                </td>
                <td className="py-3 px-4 text-center w-1/5">
                  {typeof row.s === 'boolean' ? (row.s ? <Check className="w-4 h-4 text-fg mx-auto" /> : '-') : row.s}
                </td>
                <td className="py-3 px-4 text-center w-1/5 font-bold text-blue-600 dark:text-blue-400">
                  {typeof row.g === 'boolean' ? (row.g ? <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 mx-auto stroke-[3]" /> : '-') : row.g}
                </td>
                <td className="py-3 px-4 text-center w-1/5">
                  {typeof row.e === 'boolean' ? (row.e ? <Check className="w-4 h-4 text-fg mx-auto" /> : '-') : row.e}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

