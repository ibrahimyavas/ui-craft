// Ported from MyUILibrary (types) onto kit tokens.


export type HomepageHeroStyle =
  | 'curated-gallery'
  | 'cosmic-cinematic'
  | 'digital-vision'
  | 'editorial-architectural'
  | 'perspective-corridor'
  | 'saas-centered'
  | 'split-product'
  | 'developer-code'
  | 'ecommerce-showcase';

export interface HomepageSectionVisibility {
  hero: boolean;
  logos: boolean;
  expandingGallery: boolean;
  tactileCards: boolean;
  shaderCards: boolean;
  bentoFeatures: boolean;
  statsCounter: boolean;
  pricing: boolean;
  pricingMatrix: boolean;
  testimonials: boolean;
  faq: boolean;
  ctaBanner: boolean;
  footer: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  isPopular?: boolean;
  monthlyPrice: number;
  annualPrice: number;
  description: string;
  features: string[];
  ctaText: string;
  ctaVariant: 'primary' | 'outline' | 'gradient';
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  avatarUrl?: string;
  content: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface BentoFeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  colSpan?: 'col-span-1' | 'col-span-2' | 'col-span-3';
  gradientBg?: string;
}
