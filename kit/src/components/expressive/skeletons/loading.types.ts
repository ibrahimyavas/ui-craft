// Ported from MyUILibrary (types) onto kit tokens.


export type LoadingScreenId =
  | 'minimal-brand'
  | 'cyber-terminal'
  | 'liquid-orb'
  | 'glitch-pulse';

export type SkeletonArchetypeId =
  | 'dashboard-skeleton'
  | 'card-grid-skeleton'
  | 'user-profile-skeleton'
  | 'table-skeleton'
  | 'hero-saas-skeleton'
  | 'hero-editorial-skeleton'
  | 'hero-perspective-skeleton'
  | 'hero-split-skeleton';

export type HeroSkeletonVariant = 'saas' | 'editorial' | 'perspective' | 'split';

export interface BaseSkeletonProps {
  className?: string;
  animate?: 'shimmer' | 'pulse' | 'none';
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

export interface SkeletonProps extends BaseSkeletonProps {
  width?: string | number;
  height?: string | number;
}

export interface SkeletonTextProps extends BaseSkeletonProps {
  lines?: number;
  gap?: number;
  lastLineWidth?: string;
}

export interface FullscreenLoaderProps {
  title?: string;
  subtitle?: string;
  progress?: number;
  onComplete?: () => void;
  className?: string;
}
