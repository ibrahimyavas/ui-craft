// Ported from MyUILibrary (MinimalCleanIngredientsFeature) onto kit tokens.
import * as React from "react";
import { Sprout, Droplets, RotateCcw } from "@/lib/icons";

export interface CleanIngredientItem {
  icon: React.ReactNode;
  line1: string;
  line2: string;
}

export interface MinimalCleanIngredientsFeatureProps {
  items?: CleanIngredientItem[];
  disclaimer?: string;
  className?: string;
}

export const MinimalCleanIngredientsFeature: React.FC<MinimalCleanIngredientsFeatureProps> = ({
  items = [
    {
      icon: <Sprout className="w-5 h-5 text-slate-200" />,
      line1: 'Small batch,',
      line2: 'made to order',
    },
    {
      icon: <Droplets className="w-5 h-5 text-slate-200" />,
      line1: 'Clean ingredients,',
      line2: 'nothing hidden',
    },
    {
      icon: <RotateCcw className="w-5 h-5 text-slate-200" />,
      line1: 'Free returns,',
      line2: 'no questions',
    },
  ],
  disclaimer = 'Applies to orders placed within our return window.',
  className = '',
}) => {
  return (
    <section
      className={`w-full rounded-3xl bg-[#090A0D] border border-surface/10 text-white p-8 sm:p-16 lg:p-20 shadow-2xl flex flex-col items-center justify-center text-center select-none ${className}`}
    >
      {/* 3 Editorial Feature Columns */}
      <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8">
        {items.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center">
            {/* Circular Icon Capsule */}
            <div className="w-12 h-12 rounded-full bg-surface/5 border border-surface/10 flex items-center justify-center mb-5 hover:border-surface/25 transition-colors">
              {item.icon}
            </div>

            {/* Editorial Serif Headline */}
            <h3 className="font-serif text-lg sm:text-xl font-normal text-white tracking-tight leading-snug">
              <span className="block">{item.line1}</span>
              <span className="block text-fg-subtle">{item.line2}</span>
            </h3>
          </div>
        ))}
      </div>

      {/* Subtle Bottom Disclaimer */}
      <p className="mt-14 text-[10px] sm:text-[11px] text-fg-muted font-sans tracking-wide">
        {disclaimer}
      </p>
    </section>
  );
};

