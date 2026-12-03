// Ported from MyUILibrary (pricingMatrixData) onto kit tokens.
export interface PricingMatrixPlan {
  id: string;
  name: string;
  priceMonthly: string;
  priceAnnual: string;
  periodText: string;
  description: string;
  isPopular?: boolean;
  badge?: string;
  ctaText: string;
  ctaVariant: 'primary' | 'outline' | 'ghost';
}

export interface PricingFeatureRow {
  name: string;
  tooltip?: string;
  starter: string | boolean;
  pro: string | boolean;
  enterprise: string | boolean;
}

export interface PricingFeatureGroup {
  category: string;
  features: PricingFeatureRow[];
}

export const PRICING_MATRIX_PLANS: PricingMatrixPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    priceMonthly: '$0',
    priceAnnual: '$0',
    periodText: 'Free forever',
    description: 'For individuals and small side projects getting started.',
    ctaText: 'Start for Free',
    ctaVariant: 'outline',
  },
  {
    id: 'pro',
    name: 'Pro',
    priceMonthly: '$24',
    priceAnnual: '$19',
    periodText: 'per user / month',
    description: 'For fast-growing teams that need advanced capabilities.',
    isPopular: true,
    badge: 'MOST POPULAR',
    ctaText: 'Upgrade to Pro',
    ctaVariant: 'primary',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    priceMonthly: 'Custom',
    priceAnnual: 'Custom',
    periodText: 'Billed annually',
    description: 'For large organizations requiring bespoke security and scale.',
    ctaText: 'Contact Sales',
    ctaVariant: 'outline',
  },
];

export const PRICING_MATRIX_GROUPS: PricingFeatureGroup[] = [
  {
    category: 'USAGE & CAPACITY',
    features: [
      { name: 'Active projects', starter: '3 projects', pro: 'Unlimited', enterprise: 'Unlimited' },
      { name: 'Cloud storage', starter: '5 GB', pro: '100 GB', enterprise: 'Unlimited TB' },
      { name: 'API requests / mo', starter: '10,000', pro: '500,000', enterprise: 'Custom limits' },
      { name: 'Custom domain support', starter: false, pro: true, enterprise: true },
      { name: 'Real-time sync channels', starter: false, pro: true, enterprise: true },
    ],
  },
  {
    category: 'TEAM & COLLABORATION',
    features: [
      { name: 'Team member seats', starter: 'Up to 2', pro: 'Up to 25', enterprise: 'Unlimited' },
      { name: 'Granular roles & permissions', starter: false, pro: true, enterprise: true },
      { name: 'Activity audit log history', starter: '7 days', pro: '90 days', enterprise: 'Unlimited' },
      { name: 'Shared component library', starter: false, pro: true, enterprise: true },
    ],
  },
  {
    category: 'SECURITY & SUPPORT',
    features: [
      { name: 'SLA Uptime guarantee', starter: '99.5%', pro: '99.9%', enterprise: '99.99% dedicated' },
      { name: 'SSO / SAML authentication', starter: false, pro: false, enterprise: true },
      { name: 'Dedicated success manager', starter: false, pro: false, enterprise: true },
      { name: 'Support response time', starter: 'Community', pro: '< 4 hours', enterprise: '15 min 24/7' },
    ],
  },
];

