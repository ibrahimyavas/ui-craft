// Ported from MyUILibrary (ExploreTheUnknownHero) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { ChevronDown,  Image as ImageIcon } from "@/lib/icons";

export interface Hero9PhotoPreset {
  id: string;
  label: string;
  url: string;
  category?: string;
}

export const HERO_9_PHOTO_PRESETS: Hero9PhotoPreset[] = [
  {
    id: 'turquoise-ocean',
    label: 'Turkuaz Dalgalar & Kayalıklar (Görseldeki)',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop&q=80',
    category: 'Okyanus & Deniz',
  },
  {
    id: 'aerial-coastline',
    label: 'Havadan Kıyı Şeridi & Kayan Dalgalar',
    url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1600&auto=format&fit=crop&q=80',
    category: 'Okyanus & Deniz',
  },
  {
    id: 'dramatic-alps',
    label: 'Sisli Alpler & Zirveler',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&auto=format&fit=crop&q=80',
    category: 'Dağ & Doğa',
  },
  {
    id: 'sahara-dunes',
    label: 'Altın Kum Tepeleri & Çöl Gezisi',
    url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1600&auto=format&fit=crop&q=80',
    category: 'Çöl & Keşif',
  },
  {
    id: 'nordic-aurora',
    label: 'Kuzey Işıkları & Arktik Gökyüzü',
    url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1600&auto=format&fit=crop&q=80',
    category: 'Kutup & Gökyüzü',
  },
];

export interface ExploreTheUnknownHeroProps {
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  scrollBadgeText?: string;
  appStoreText?: string;
  appStoreTitle?: string;
  googlePlayText?: string;
  googlePlayTitle?: string;
  backgroundImageUrl?: string;
  showPhotoSwitcher?: boolean;
  onAppStoreClick?: () => void;
  onGooglePlayClick?: () => void;
  onScrollClick?: () => void;
  className?: string;
}

export const ExploreTheUnknownHero: React.FC<ExploreTheUnknownHeroProps> = ({
  titleLine1 = 'Explore the',
  titleLine2 = 'unknown',
  subtitle = 'Your next adventure starts here.',
  scrollBadgeText = 'Scroll',
  appStoreText = 'Download on the',
  appStoreTitle = 'App Store',
  googlePlayText = 'GET IT ON',
  googlePlayTitle = 'Google Play',
  backgroundImageUrl,
  showPhotoSwitcher = false,
  onAppStoreClick,
  onGooglePlayClick,
  onScrollClick,
  className = '',
}) => {
  const [currentImage, setCurrentImage] = useState<string>(
    backgroundImageUrl || HERO_9_PHOTO_PRESETS[0].url
  );

  const activeImage = backgroundImageUrl || currentImage;

  return (
    <section
      className={`relative w-full min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-end p-6 sm:p-10 lg:p-14 select-none ${className}`}
    >
      {/* 1. Full-Bleed Background Image with Smooth Fade */}
      <img
        src={activeImage}
        alt="Hero Background Panorama"
        className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out"
      />

      {/* 2. Gradient Vignette Overlays for High Text Contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 pointer-events-none" />

      {/* 3. Top Floating Photo Switcher Bar (If enabled or hovered) */}
      {showPhotoSwitcher && (
        <div className="absolute top-4 right-4 z-20 p-2 bg-black/60 backdrop-blur-md rounded-2xl border border-surface/20 flex items-center gap-2 text-xs">
          <span className="text-white/80 font-semibold px-1 flex items-center gap-1">
            <ImageIcon className="w-3.5 h-3.5 text-cyan-400" /> Manzara Seç:
          </span>
          <div className="flex items-center gap-1.5">
            {HERO_9_PHOTO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setCurrentImage(preset.url)}
                title={preset.label}
                className={`w-7 h-7 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                  activeImage === preset.url ? 'border-cyan-400 scale-110 shadow-md ring-2 ring-cyan-400/40' : 'border-surface/30 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4. Bottom Row: Split Left (Title + Scroll) & Right (Subtitle + App Stores) */}
      <div className="relative z-10 w-full flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
        {/* Left Side: Massive Clean White Title & Scroll Pill */}
        <div className="flex flex-col items-start">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.02] drop-shadow-md">
            <span className="block">{titleLine1}</span>
            <span className="block">{titleLine2}</span>
          </h1>

          {/* Scroll Pill Indicator (As seen in screenshot: • Scroll ⌄) */}
          <button
            type="button"
            onClick={onScrollClick}
            className="mt-6 sm:mt-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface/20 hover:bg-surface/30 active:scale-95 backdrop-blur-md border border-surface/25 text-white text-xs font-medium shadow-md transition-all cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-surface animate-pulse" />
            <span>{scrollBadgeText}</span>
            <ChevronDown className="w-3 h-3 text-white/80" />
          </button>
        </div>

        {/* Right Side: Adventure Subtitle & App Store Capsules */}
        <div className="flex flex-col items-start lg:items-end gap-3 w-full lg:w-auto">
          <p className="text-xs sm:text-sm font-medium text-white/90 drop-shadow-sm">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Apple App Store Button */}
            <button
              type="button"
              onClick={onAppStoreClick}
              className="bg-black/65 hover:bg-black/85 active:scale-95 backdrop-blur-md border border-surface/20 text-white rounded-xl px-3.5 py-2 flex items-center gap-2.5 transition-all shadow-lg cursor-pointer"
            >
              {/* Apple SVG Icon */}
              <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.85c.66-.82 1.11-1.96.99-3.1-.96.04-2.13.65-2.81 1.45-.59.68-1.12 1.83-1 2.96 1.08.08 2.16-.54 2.82-1.31z" />
              </svg>
              <div className="flex flex-col items-start leading-none text-left">
                <span className="text-[9px] uppercase tracking-wider text-fg-subtle font-medium">
                  {appStoreText}
                </span>
                <span className="text-xs font-bold text-white tracking-tight mt-0.5">
                  {appStoreTitle}
                </span>
              </div>
            </button>

            {/* Google Play Store Button */}
            <button
              type="button"
              onClick={onGooglePlayClick}
              className="bg-black/65 hover:bg-black/85 active:scale-95 backdrop-blur-md border border-surface/20 text-white rounded-xl px-3.5 py-2 flex items-center gap-2.5 transition-all shadow-lg cursor-pointer"
            >
              {/* Google Play Triangle SVG Icon */}
              <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a1.996 1.996 0 0 1-.61-.92L3 21.1V2.9c0-.053.003-.106.01-.157.062-.357.253-.679.599-.929zm11.233 11.233l2.257 2.257-11.7 6.755 9.443-9.012zm0-2.094L5.4 1.941l11.7 6.755-2.258 2.257zm1.469 1.047l3.811 2.2c.594.343.878.887.878 1.488s-.284 1.145-.878 1.488l-3.811 2.2-2.193-2.193 2.193-5.183z" />
              </svg>
              <div className="flex flex-col items-start leading-none text-left">
                <span className="text-[9px] uppercase tracking-wider text-fg-subtle font-medium">
                  {googlePlayText}
                </span>
                <span className="text-xs font-bold text-white tracking-tight mt-0.5">
                  {googlePlayTitle}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
