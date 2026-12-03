// Ported from MyUILibrary (CinematicExpandingGallery) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight } from "@/lib/icons";
import { GALLERY_REEL_ITEMS, GalleryReelItem } from "@/components/blocks/heroes/gallery-reel.data";

export interface CinematicGalleryProps {
  items?: GalleryReelItem[];
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  onCtaClick?: () => void;
}

export const CinematicExpandingGallery: React.FC<CinematicGalleryProps> = ({
  items = GALLERY_REEL_ITEMS,
  headline = 'Adaptive spaces built for living, working, and architectural longevity.',
  subheadline = 'Thoughtful planning, refined finishes, and an eye for enduring quality.',
  ctaText = 'View Collection',
  onCtaClick,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const activeItem = items[activeIndex];

  return (
    <section className="py-12 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 select-none">
      {/* Dark Obsidian Cinematic Showcase Container Matching Screenshot */}
      <div className="relative overflow-hidden rounded-[32px] bg-[#070A0F] border border-slate-800/80 p-6 sm:p-10 lg:p-12 shadow-2xl text-white space-y-8">
        
        {/* Top Header & Pagination Arrows (Right-Aligned) */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-fg-subtle">
              Curated Portfolio Reel
            </span>
          </div>

          {/* Top Right Navigation Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="w-9 h-9 rounded-xl bg-surface/10 hover:bg-surface/20 border border-surface/10 flex items-center justify-center text-white/80 hover:text-white transition-all active:scale-95 shadow-sm"
              title="Önceki Proje"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="w-9 h-9 rounded-xl bg-surface/10 hover:bg-surface/20 border border-surface/10 flex items-center justify-center text-white/80 hover:text-white transition-all active:scale-95 shadow-sm"
              title="Sonraki Proje"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Expanding Horizontal Accordion Panels Matching Screenshot */}
        <div className="flex gap-3 sm:gap-4 h-[260px] sm:h-[340px] lg:h-[380px] w-full overflow-hidden">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            const isNeighbor = idx === (activeIndex + 1) % items.length;

            return (
              <div
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`relative rounded-[22px] overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group ${
                  isActive
                    ? 'flex-[3.5] sm:flex-[4]'
                    : isNeighbor
                    ? 'flex-[1.4] sm:flex-[1.8]'
                    : 'flex-[0.6] sm:flex-[0.8] opacity-60 hover:opacity-90'
                }`}
                style={{
                  backgroundImage: `${item.gradient}, ${item.imageBg}`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                {/* Architectural Grid / Texture Layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                {/* Subtle Inner Glass Border */}
                <div className="absolute inset-0 ring-1 ring-inset ring-surface/15 rounded-[22px] pointer-events-none" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between text-white">
                  {/* Top Category Badge */}
                  <div className="flex justify-between items-start">
                    <span
                      className={`text-[10px] sm:text-xs uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-surface/15 transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {item.category}
                    </span>

                    {isActive && (
                      <div className="w-7 h-7 rounded-full bg-surface/20 backdrop-blur-md flex items-center justify-center text-white">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    )}
                  </div>

                  {/* Bottom Title & Tag (Visible prominently on active card) */}
                  <div className="space-y-1">
                    {isActive ? (
                      <>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-fg-subtle block">
                          Project 0{idx + 1}
                        </span>
                        <h3 className="text-base sm:text-xl font-bold text-white tracking-tight drop-shadow-md">
                          {item.title}
                        </h3>
                      </>
                    ) : (
                      <div className="rotate-[-90deg] origin-bottom-left absolute bottom-6 left-6 whitespace-nowrap text-xs font-bold text-white/80 opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        {item.title}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Section: Headline & Action Button Matching Screenshot */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-4 border-t border-slate-800/80">
          <div className="space-y-1.5 max-w-2xl">
            <h4 className="text-sm sm:text-base font-bold text-white tracking-tight leading-snug">
              {activeItem?.tagline || headline}
            </h4>
            <p className="text-xs sm:text-[13px] text-fg-subtle leading-relaxed font-normal">
              {subheadline}
            </p>
          </div>

          <Button
            size="md"
            variant="primary"
            onClick={onCtaClick || (() => alert('Koleksiyon sayfasına yönlendiriliyorsunuz...'))}
            className="bg-surface hover:bg-canvas-subtle text-fg font-bold px-6 py-2.5 rounded-full shadow-lg self-start md:self-auto shrink-0 flex items-center gap-2"
          >
            <span>{ctaText}</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

      </div>
    </section>
  );
};

