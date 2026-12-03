// Ported from MyUILibrary (types) onto kit tokens.


export type PricingArchetypeId =
  | 'elevated-center'
  | 'four-column-tier'
  | 'dual-success-dark'
  | 'dot-grid-matrix'
  | 'obsidian-glow';

export interface BasePricingPlan {
  id: string;
  name: string;
  priceMonthly: string | number;
  priceAnnual?: string | number;
  periodText?: string;
  description?: string;
  badge?: string;
  isPopular?: boolean;
  features: string[];
  ctaText: string;
  ctaVariant?: 'primary' | 'outline' | 'gradient' | 'white' | 'dark';
}

