// Ported from MyUILibrary (OrganicHarvestHero) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface OrganicHarvestHeroProps {
  badgeText?: string;
  title?: string;
  titleAccent?: string;
  description?: string;
  ctaText?: string;
  theme?: 'light' | 'dark';
  images?: {
    topLeft: string;
    topRight: string;
    bottomLeft: string;
    bottomRight: string;
  };
  onCtaClick?: () => void;
  className?: string;
}

export const DEFAULT_HARVEST_IMAGES = {
  topLeft: 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=600&auto=format&fit=crop&q=80', // Zucchini & squash
  topRight: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&auto=format&fit=crop&q=80', // Green fruits/veggies
  bottomLeft: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&auto=format&fit=crop&q=80', // Strawberries
  bottomRight: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=600&auto=format&fit=crop&q=80', // Purple cauliflower/cabbage
};

export const OrganicHarvestHero: React.FC<OrganicHarvestHeroProps> = ({
  badgeText = 'Discover',
  title = 'Freshness',
  titleAccent: _titleAccent = '#0D9488',
  description = 'Explore a vibrant harvest of organic, seasonal fruits and vegetables, bursting with flavors. Unveil a guaranteed selection of naturally delicious and nutritious premium produce sourced directly from local farms!',
  ctaText = 'Shop Now',
  theme = 'light',
  images = DEFAULT_HARVEST_IMAGES,
  onCtaClick,
  className = '',
}) => {
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>(theme);

  const isDark = currentTheme === 'dark';

  return (
    <section
      className={`relative w-full rounded-3xl p-8 sm:p-14 lg:p-16 transition-colors duration-300 select-none overflow-hidden ${
        isDark ? 'bg-[#0A0C10] text-white' : 'bg-surface text-fg'
      } border border-line/80 shadow-xl ${className}`}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* 1. Left Typography & CTA */}
        <div className="flex flex-col space-y-6 text-left">
          {/* Badge */}
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-semibold tracking-wider uppercase ${
                isDark ? 'text-indigo-400' : 'text-teal-700'
              }`}
            >
              {badgeText}
            </span>
          </div>

          {/* Main Title with Accent Line */}
          <div>
            <h1
              className={`text-4xl sm:text-6xl font-light tracking-tight ${
                isDark
                  ? 'bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent'
                  : 'text-[#1E747D]'
              }`}
            >
              {title}
            </h1>
            {/* Accent Underline */}
            <div
              className={`w-16 h-1 mt-2 rounded-full ${
                isDark ? 'bg-indigo-500' : 'bg-[#5B92A2]'
              }`}
            />
          </div>

          {/* Description */}
          <p
            className={`text-xs sm:text-sm leading-relaxed max-w-lg ${
              isDark ? 'text-fg-subtle' : 'text-fg-body'
            }`}
          >
            {description}
          </p>

          {/* CTA Button & Theme Toggle */}
          <div className="pt-2 flex items-center gap-4">
            <button
              type="button"
              onClick={onCtaClick}
              className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shadow-md hover:scale-105 active:scale-95 ${
                isDark
                  ? 'bg-[#0091FF] hover:bg-[#007FE0] text-white shadow-blue-500/20'
                  : 'bg-[#10B981] hover:bg-[#059669] text-white shadow-emerald-500/20'
              }`}
            >
              {ctaText}
            </button>

            <button
              type="button"
              onClick={() => setCurrentTheme(isDark ? 'light' : 'dark')}
              className="text-[11px] font-medium text-fg-subtle hover:text-fg-body underline cursor-pointer"
            >
              {isDark ? 'Açık Mod Göster' : 'Karanlık Mod Göster'}
            </button>
          </div>
        </div>

        {/* 2. Right Pinwheel / Cloverleaf 4-Quadrant Media Collage */}
        <div className="relative w-full max-w-[420px] aspect-square mx-auto">
          {/* Collage Grid */}
          <div className="w-full h-full grid grid-cols-2 gap-3 relative">
            {/* Tile 1: Top-Left (Concave bottom-right corner) */}
            <div
              className="relative overflow-hidden rounded-2xl shadow-md group"
              style={{
                borderBottomRightRadius: '36px',
              }}
            >
              <img
                src={images.topLeft}
                alt="Fresh squash"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Tile 2: Top-Right (Concave bottom-left corner) */}
            <div
              className="relative overflow-hidden rounded-2xl shadow-md group"
              style={{
                borderBottomLeftRadius: '36px',
              }}
            >
              <img
                src={images.topRight}
                alt="Green produce"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Tile 3: Bottom-Left (Concave top-right corner) */}
            <div
              className="relative overflow-hidden rounded-2xl shadow-md group"
              style={{
                borderTopRightRadius: '36px',
              }}
            >
              <img
                src={images.bottomLeft}
                alt="Strawberries"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Tile 4: Bottom-Right (Concave top-left corner) */}
            <div
              className="relative overflow-hidden rounded-2xl shadow-md group"
              style={{
                borderTopLeftRadius: '36px',
              }}
            >
              <img
                src={images.bottomRight}
                alt="Purple cabbage"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Negative Space Center Cloverleaf Shape (Görseldeki 4 parçanın ortasındaki oyuk boşluk) */}
            <div
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-2xl rotate-45 pointer-events-none transition-colors duration-300 ${
                isDark ? 'bg-[#0A0C10]' : 'bg-surface'
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

