// Ported from MyUILibrary (PricingComparisonMatrix) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Check,
  Minus,
  ArrowRight,
  Zap } from "@/lib/icons";
import {
  PRICING_MATRIX_PLANS,
  PRICING_MATRIX_GROUPS,
  PricingMatrixPlan,
  PricingFeatureGroup,
} from "@/components/blocks/pricing/pricing-matrix.data";

export interface PricingComparisonMatrixProps {
  title?: string;
  subtitle?: string;
  plans?: PricingMatrixPlan[];
  groups?: PricingFeatureGroup[];
  onSelectPlan?: (planId: string) => void;
}

export const PricingComparisonMatrix: React.FC<PricingComparisonMatrixProps> = ({
  title = 'Find the right plan for your team',
  subtitle = 'Everything you need to ship faster with your team. Choose the plan that best matches your scale and workflow.',
  plans = PRICING_MATRIX_PLANS,
  groups = PRICING_MATRIX_GROUPS,
  onSelectPlan,
}) => {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');

  const renderCellContent = (value: string | boolean) => {
    if (typeof value === 'boolean') {
      return value ? (
        <div className="w-5 h-5 rounded-md bg-fg text-canvas flex items-center justify-center mx-auto shadow-xs">
          <Check className="w-3.5 h-3.5 stroke-[3]" />
        </div>
      ) : (
        <Minus className="w-4 h-4 text-fg-subtle mx-auto" />
      );
    }
    return (
      <span className="text-xs sm:text-[13px] font-semibold text-fg ">
        {value}
      </span>
    );
  };

  return (
    <section className="py-12 lg:py-20 max-w-6xl mx-auto px-4 sm:px-6 select-none">
      {/* 1. Header Section Matching the Screenshot */}
      <div className="space-y-4 mb-10 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-fg-muted flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" /> COMPARE PLANS
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight leading-tight">
          {title}
        </h2>

        <p className="text-xs sm:text-sm text-fg-body leading-relaxed max-w-2xl">
          {subtitle}
        </p>

        {/* Monthly / Annual Billing Selector */}
        <div className="pt-2 flex items-center gap-3">
          <div className="inline-flex p-1 rounded-2xl bg-canvas-subtle border border-line text-xs font-bold">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-3.5 py-1.5 rounded-xl transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-surface text-fg shadow-xs'
                  : 'text-fg-muted hover:text-fg '
              }`}
            >
              Aylık Ödeme
            </button>
            <button
              onClick={() => setBillingPeriod('annual')}
              className={`px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-all ${
                billingPeriod === 'annual'
                  ? 'bg-surface text-fg shadow-xs'
                  : 'text-fg-muted hover:text-fg '
              }`}
            >
              <span>Yıllık Ödeme</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300">
                -%20
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Full Pricing Comparison Table Matching the Screenshot */}
      <div className="overflow-x-auto rounded-3xl border border-line/90 bg-surface shadow-xl">
        <table className="w-full min-w-[700px] border-collapse text-left">
          {/* Table Header: Plans & Prices */}
          <thead>
            <tr className="border-b border-line/80 ">
              {/* Feature Column Header */}
              <th className="p-6 pb-8 align-bottom w-2/5">
                <span className="text-xs font-bold uppercase tracking-wider text-fg-subtle">
                  FEATURES
                </span>
              </th>

              {/* 3 Plan Columns */}
              {plans.map((plan) => (
                <th
                  key={plan.id}
                  className={`p-6 text-center align-top relative w-1/5 ${
                    plan.isPopular
                      ? 'bg-surface-muted/80 border-x border-line/80 '
                      : ''
                  }`}
                >
                  {/* Most Popular Badge on Top */}
                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-fg text-canvas shadow-md">
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div className="space-y-1.5 pt-2">
                    <h3 className="text-lg font-bold text-fg ">
                      {plan.name}
                    </h3>

                    <div className="pt-1">
                      <span className="text-3xl font-extrabold text-fg tracking-tight">
                        {billingPeriod === 'annual' ? plan.priceAnnual : plan.priceMonthly}
                      </span>
                    </div>

                    <p className="text-[11px] text-fg-muted ">
                      {plan.periodText}
                    </p>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Table Body: Grouped Categories and Features */}
          <tbody className="divide-y divide-line text-sm">
            {groups.map((group, _gIdx) => (
              <React.Fragment key={group.category}>
                {/* Category Header Row */}
                <tr className="bg-surface-muted/50 ">
                  <td
                    colSpan={4}
                    className="py-3 px-6 text-[11px] font-bold uppercase tracking-wider text-fg-muted "
                  >
                    {group.category}
                  </td>
                </tr>

                {/* Feature Rows */}
                {group.features.map((feature, _fIdx) => (
                  <tr
                    key={feature.name}
                    className="hover:bg-surface-muted/60 transition-colors"
                  >
                    {/* Feature Title */}
                    <td className="py-4 px-6 text-xs sm:text-[13px] font-medium text-fg ">
                      {feature.name}
                    </td>

                    {/* Starter Column */}
                    <td className="py-4 px-6 text-center align-middle">
                      {renderCellContent(feature.starter)}
                    </td>

                    {/* Pro Column (Highlighted Column) */}
                    <td className="py-4 px-6 text-center align-middle bg-surface-muted/80 border-x border-line/80 ">
                      {renderCellContent(feature.pro)}
                    </td>

                    {/* Enterprise Column */}
                    <td className="py-4 px-6 text-center align-middle">
                      {renderCellContent(feature.enterprise)}
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            ))}

            {/* Bottom Row: CTA Buttons matching Screenshot */}
            <tr className="border-t-2 border-line ">
              <td className="p-6"></td>

              {plans.map((plan) => (
                <td
                  key={`cta-${plan.id}`}
                  className={`p-6 text-center ${
                    plan.isPopular
                      ? 'bg-surface-muted/80 border-x border-line/80 '
                      : ''
                  }`}
                >
                  <Button
                    size="md"
                    variant={plan.isPopular ? 'primary' : 'outline'}
                    onClick={() => onSelectPlan?.(plan.id) || alert(`${plan.name} planı seçildi!`)}
                    className={`w-full text-xs font-bold py-2.5 rounded-xl shadow-xs ${
                      plan.isPopular
                        ? 'bg-fg hover:bg-fg/85 text-canvas shadow-md'
                        : 'border-line text-fg '
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    {plan.isPopular && <ArrowRight className="w-3.5 h-3.5 ml-1.5" />}
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};

