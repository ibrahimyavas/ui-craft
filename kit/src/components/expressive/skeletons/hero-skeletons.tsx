// Ported from MyUILibrary (HeroSkeletons) onto kit tokens.
import * as React from "react";
import { Skeleton, SkeletonText, SkeletonCircle } from "@/components/expressive/skeletons/base-skeleton";

export type HeroSkeletonVariant = 'saas' | 'editorial' | 'perspective' | 'split';

// 1. Centered SaaS Product Hero Skeleton (Badge + Big H1 + Dual CTAs + Huge App Window Mockup)
export const SaaSHeroSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full max-w-5xl mx-auto space-y-8 text-center px-4 py-8 ${className}`}>
      {/* Top Pill Badge */}
      <div className="flex justify-center">
        <Skeleton width="180px" height="32px" rounded="full" />
      </div>

      {/* Massive Centered Headline */}
      <div className="space-y-3 max-w-3xl mx-auto flex flex-col items-center">
        <Skeleton width="90%" height="48px" rounded="xl" />
        <Skeleton width="65%" height="48px" rounded="xl" />
      </div>

      {/* Subtitle Lines */}
      <div className="max-w-xl mx-auto space-y-2 flex flex-col items-center">
        <Skeleton width="85%" height="16px" rounded="md" />
        <Skeleton width="60%" height="16px" rounded="md" />
      </div>

      {/* Dual CTA Buttons & Social Proof */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <Skeleton width="160px" height="48px" rounded="xl" />
        <Skeleton width="140px" height="48px" rounded="xl" />
      </div>

      {/* Social Proof Avatars Skeleton */}
      <div className="flex items-center justify-center gap-3 pt-2">
        <div className="flex -space-x-2">
          <SkeletonCircle size={28} />
          <SkeletonCircle size={28} />
          <SkeletonCircle size={28} />
          <SkeletonCircle size={28} />
        </div>
        <Skeleton width="130px" height="14px" rounded="sm" />
      </div>

      {/* Huge App Window / Dashboard Preview Shimmer */}
      <div className="pt-6">
        <div className="p-3 bg-surface border border-line/80 rounded-3xl shadow-2xl space-y-3">
          {/* Window Chrome Header Bar */}
          <div className="flex items-center justify-between px-3 py-2 border-b border-line ">
            <div className="flex items-center gap-1.5">
              <Skeleton width="10px" height="10px" rounded="full" />
              <Skeleton width="10px" height="10px" rounded="full" />
              <Skeleton width="10px" height="10px" rounded="full" />
            </div>
            <Skeleton width="220px" height="20px" rounded="lg" />
            <Skeleton width="40px" height="16px" rounded="sm" />
          </div>

          {/* App Window Body Preview */}
          <Skeleton height="320px" rounded="2xl" className="w-full" />
        </div>
      </div>
    </div>
  );
};

// 2. Editorial & Architectural Hero Skeleton (Asymmetric Headline + Left Column + Right Image Showcase)
export const EditorialHeroSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full max-w-6xl mx-auto space-y-8 px-4 py-8 ${className}`}>
      {/* Top Editorial Index Bar */}
      <div className="flex items-center justify-between border-b border-line pb-4">
        <Skeleton width="140px" height="16px" rounded="sm" />
        <Skeleton width="180px" height="16px" rounded="sm" />
        <Skeleton width="90px" height="28px" rounded="full" />
      </div>

      {/* Massive Brutalist Headline Skeleton */}
      <div className="space-y-3">
        <Skeleton width="100%" height="64px" rounded="xl" />
        <Skeleton width="75%" height="64px" rounded="xl" />
      </div>

      {/* Asymmetric 2-Column Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
        {/* Left Column: Narrative text & CTAs */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <Skeleton width="60px" height="20px" rounded="sm" />
            <SkeletonText lines={4} lastLineWidth="80%" gap={3} />
          </div>

          <div className="flex items-center gap-4 pt-4">
            <Skeleton width="160px" height="52px" rounded="none" />
            <Skeleton width="120px" height="52px" rounded="none" />
          </div>
        </div>

        {/* Right Column: Large Architectural Showcase Banner */}
        <div className="lg:col-span-7">
          <Skeleton height="380px" rounded="none" className="w-full shadow-lg" />
        </div>
      </div>
    </div>
  );
};

// 3. Perspective Corridor 3D Hero Skeleton (3D Wireframe Depth + Floating Title)
export const PerspectiveCorridorHeroSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full min-h-[460px] bg-[#050811] border border-slate-800 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden ${className}`}>
      {/* 3D Wireframe Perspective Grid Lines Simulation */}
      <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
        <div className="w-[120%] h-[120%] border border-blue-500/40 rounded-full scale-150 animate-pulse" />
        <div className="absolute w-[80%] h-[80%] border border-cyan-500/40 rounded-full scale-125" />
        <div className="absolute w-[40%] h-[40%] border border-indigo-500/40 rounded-full" />
      </div>

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between">
        <Skeleton width="120px" height="24px" rounded="lg" className="bg-inverse" />
        <Skeleton width="90px" height="32px" rounded="full" className="bg-inverse" />
      </div>

      {/* Center Floating 3D Title Block */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-4 max-w-2xl mx-auto py-12">
        <Skeleton width="80px" height="20px" rounded="full" className="bg-blue-900/60" />
        <Skeleton width="85%" height="44px" rounded="xl" className="bg-inverse" />
        <Skeleton width="60%" height="44px" rounded="xl" className="bg-inverse" />
        <Skeleton width="70%" height="16px" rounded="md" className="bg-inverse/80" />
        <div className="pt-2">
          <Skeleton width="160px" height="44px" rounded="xl" className="bg-blue-600/60" />
        </div>
      </div>

      {/* Bottom Footer Indicators */}
      <div className="relative z-10 flex items-center justify-between pt-4 border-t border-slate-800/80 text-xs">
        <Skeleton width="100px" height="12px" rounded="sm" className="bg-inverse" />
        <Skeleton width="60px" height="12px" rounded="sm" className="bg-inverse" />
      </div>
    </div>
  );
};

// 4. Split Media Hero Skeleton (Left Form & Text + Right Interactive Canvas Device)
export const SplitMediaHeroSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-4 py-8 ${className}`}>
      {/* Left Column: Header, Inputs, Button */}
      <div className="lg:col-span-6 space-y-6">
        <Skeleton width="130px" height="28px" rounded="full" />
        <div className="space-y-2">
          <Skeleton width="95%" height="40px" rounded="xl" />
          <Skeleton width="80%" height="40px" rounded="xl" />
        </div>
        <SkeletonText lines={3} lastLineWidth="60%" gap={2.5} />

        {/* Form Inputs Row */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Skeleton width="100%" height="48px" rounded="xl" className="flex-1" />
          <Skeleton width="140px" height="48px" rounded="xl" />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <SkeletonCircle size={20} />
          <Skeleton width="180px" height="12px" rounded="sm" />
        </div>
      </div>

      {/* Right Column: Device Screen / Interactive Canvas Shimmer */}
      <div className="lg:col-span-6">
        <div className="p-4 bg-surface border border-line/80 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <Skeleton width="100px" height="18px" rounded="md" />
            <Skeleton width="32px" height="32px" rounded="full" />
          </div>
          <Skeleton height="260px" rounded="2xl" className="w-full" />
          <div className="grid grid-cols-3 gap-3 pt-1">
            <Skeleton height="60px" rounded="xl" />
            <Skeleton height="60px" rounded="xl" />
            <Skeleton height="60px" rounded="xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

// Polymorphic Master Hero Skeleton Component
export const HeroSkeleton: React.FC<{
  variant?: HeroSkeletonVariant;
  className?: string;
}> = ({ variant = 'saas', className = '' }) => {
  switch (variant) {
    case 'editorial':
      return <EditorialHeroSkeleton className={className} />;
    case 'perspective':
      return <PerspectiveCorridorHeroSkeleton className={className} />;
    case 'split':
      return <SplitMediaHeroSkeleton className={className} />;
    case 'saas':
    default:
      return <SaaSHeroSkeleton className={className} />;
  }
};

