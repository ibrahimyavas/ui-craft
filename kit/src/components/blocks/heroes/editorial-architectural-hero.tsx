// Ported from MyUILibrary (EditorialArchitecturalHero) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "@/lib/icons";

export interface EditorialHeroProps {
  topLabel?: string;
  headline?: string;
  description?: string;
  ctaText?: string;
  secondaryCtaText?: string;
  paintingStyle?: 'alps-watercolor' | 'tuscan-dusk' | 'nordic-forest' | 'japanese-mist';
  onCtaClick?: () => void;
}

export const EditorialArchitecturalHero: React.FC<EditorialHeroProps> = ({
  topLabel = 'Architecture, interiors, and spaces built to last',
  headline = 'Design-led homes for people who care how a place feels.',
  description = 'From first sketch to final detail, we shape residential projects that balance light, material, and daily life. Thoughtful planning, refined finishes, and a calm build process.',
  ctaText = 'Explore Projects',
  secondaryCtaText = 'Studio Philosophy',
  paintingStyle: initialPaintingStyle = 'alps-watercolor',
  onCtaClick,
}) => {
  const [painting, setPainting] = useState(initialPaintingStyle);

  const paintings = {
    'alps-watercolor': {
      name: 'Alpine Landscape',
      bgGradient: 'linear-gradient(180deg, #b8c6db 0%, #cfd9df 25%, #8ba892 55%, #59614a 80%, #3e4235 100%)',
      overlayArt: 'radial-gradient(ellipse 120% 80% at 50% 20%, rgba(214, 228, 237, 0.9) 0%, rgba(184, 198, 180, 0.7) 40%, rgba(85, 99, 72, 0.85) 85%)',
    },
    'tuscan-dusk': {
      name: 'Tuscan Sunset',
      bgGradient: 'linear-gradient(180deg, #fbc2eb 0%, #a6c1ee 30%, #e6b980 60%, #eacda3 100%)',
      overlayArt: 'radial-gradient(ellipse 120% 80% at 50% 20%, rgba(254, 219, 210, 0.9) 0%, rgba(224, 185, 155, 0.7) 45%, rgba(140, 90, 65, 0.85) 90%)',
    },
    'nordic-forest': {
      name: 'Nordic Pine Mist',
      bgGradient: 'linear-gradient(180deg, #d39d38 0%, rgba(102, 126, 234, 0.6) 30%, #203a43 70%, #0f2027 100%)',
      overlayArt: 'radial-gradient(ellipse 120% 80% at 50% 20%, rgba(200, 220, 230, 0.85) 0%, rgba(80, 110, 100, 0.75) 50%, rgba(20, 45, 35, 0.9) 90%)',
    },
    'japanese-mist': {
      name: 'Japanese Mountain Ink',
      bgGradient: 'linear-gradient(180deg, #e0eafc 0%, #cfdef3 40%, #7f8c8d 75%, #2c3e50 100%)',
      overlayArt: 'radial-gradient(ellipse 120% 80% at 50% 20%, rgba(245, 247, 250, 0.9) 0%, rgba(175, 185, 195, 0.7) 50%, rgba(50, 60, 75, 0.9) 90%)',
    },
  };

  const currentArt = paintings[painting] || paintings['alps-watercolor'];

  return (
    <section className="py-8 sm:py-12 lg:py-16 max-w-5xl mx-auto px-4 sm:px-6">
      {/* Editorial Card Frame Matching the Exact Screenshot */}
      <div className="relative overflow-hidden rounded-3xl bg-surface border border-line/90 shadow-2xl transition-all duration-500">
        
        {/* Top Painting / Artwork Canvas with Soft Organic Bottom Fade */}
        <div className="relative w-full h-[220px] sm:h-[300px] lg:h-[360px] overflow-hidden">
          {/* Base Atmospheric Oil / Watercolor Landscape Render */}
          <div
            className="absolute inset-0 transition-all duration-1000 scale-105"
            style={{
              backgroundImage: `${currentArt.overlayArt}, ${currentArt.bgGradient}`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />

          {/* Painterly Texture & Scenic Organic Mountains Filter */}
          <svg className="absolute inset-0 w-full h-full opacity-35 mix-blend-overlay pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <filter id="noiseFilter">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
          </svg>

          {/* Soft Horizon Blend into Content (Fade to White/Dark Surface) */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface via-surface/80 to-transparent dark:to-transparent" />

          {/* Top Floating Style Switcher Badge */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 p-1 bg-surface/75 backdrop-blur-md rounded-full border border-surface/60 shadow-sm text-xs">
            {(Object.keys(paintings) as (keyof typeof paintings)[]).map((key) => (
              <button
                key={key}
                onClick={() => setPainting(key)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all ${
                  painting === key
                    ? 'bg-fg text-canvas shadow-xs'
                    : 'text-fg-body hover:text-fg '
                }`}
              >
                {paintings[key].name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Content Section (Exact Typography Hierarchy from Screenshot) */}
        <div className="relative px-6 pb-10 pt-2 sm:px-12 sm:pb-14 sm:pt-4 space-y-6 max-w-3xl">
          {/* 1. Sub-Label Tagline */}
          <p className="text-xs sm:text-[13px] font-medium tracking-wide text-fg-muted select-none">
            {topLabel}
          </p>

          {/* 2. Main High-Contrast Editorial Serif Headline */}
          <h1
            className="text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-tight text-fg leading-[1.18]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {headline}
          </h1>

          {/* 3. Refined Body Text */}
          <p className="text-xs sm:text-[14px] leading-relaxed text-fg-body max-w-2xl font-light">
            {description}
          </p>

          {/* 4. Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <Button
              size="md"
              variant="primary"
              onClick={onCtaClick || (() => alert('Mimari projeler listeleniyor...'))}
              className="bg-fg hover:bg-fg/85 text-canvas font-semibold px-6 rounded-full shadow-md"
            >
              {ctaText}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              size="md"
              variant="outline"
              onClick={() => alert('Stüdyo manifestosu açılıyor...')}
              className="rounded-full border-line-strong text-fg hover:bg-canvas-subtle "
            >
              {secondaryCtaText}
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
};

