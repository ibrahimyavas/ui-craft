// Ported from MyUILibrary (DynamicPhotoSliderHero) onto kit tokens.
import * as React from "react";
import { useState, useEffect } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "@/lib/icons";

export interface PhotoSlide {
  id: string;
  url: string;
  title?: string;
  subtitle?: string;
  caption?: string;
}

export interface DynamicPhotoSliderHeroProps {
  slides?: PhotoSlide[];
  autoPlayInterval?: number; // ms
  title?: string;
  subtitle?: string;
  ctaText?: string;
  onCtaClick?: () => void;
  className?: string;
}

export const DEFAULT_HERO_SLIDES: PhotoSlide[] = [
  {
    id: 'slide-1',
    url: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1920&auto=format&fit=crop&q=85',
    title: 'Sustainable Solutions for a Better Future',
    subtitle: 'Empowering businesses and communities to thrive in a low-carbon world through tailored clean energy solutions.',
    caption: 'Offshore Wind Farm • North Sea',
  },
  {
    id: 'slide-2',
    url: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=1920&auto=format&fit=crop&q=85',
    title: 'Harnessing the Pure Power of the Sun',
    subtitle: 'Next-generation solar infrastructures engineered for maximum efficiency and urban sustainability.',
    caption: 'Solar Microgrid • Atacama',
  },
  {
    id: 'slide-3',
    url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1920&auto=format&fit=crop&q=85',
    title: 'Pioneering Clean Kinetic Architecture',
    subtitle: 'Building the next era of emission-free commercial facilities and regenerative ecosystems.',
    caption: 'Kinetic Green Towers • Oslo',
  },
];

export const DynamicPhotoSliderHero: React.FC<DynamicPhotoSliderHeroProps> = ({
  slides = DEFAULT_HERO_SLIDES,
  autoPlayInterval = 5000,
  title = 'Sustainable Solutions for a Better Future',
  subtitle = 'Empowering businesses and communities to thrive in a low-carbon world through tailored clean energy solutions.',
  ctaText = 'Start a Project',
  onCtaClick,
  className = '',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto-advance slides
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [isPlaying, autoPlayInterval, slides.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const activeSlide = slides[currentIndex];
  const activeTitle = activeSlide.title || title;
  const activeSubtitle = activeSlide.subtitle || subtitle;

  return (
    <section
      className={`relative w-full h-[620px] sm:h-[720px] overflow-hidden select-none bg-inverse text-white rounded-3xl ${className}`}
    >
      {/* 1. Background Photo Carousel with Smooth Fade & Scale Transition */}
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex ? 'opacity-100 scale-100 z-0' : 'opacity-0 scale-105 pointer-events-none z-0'
          }`}
          style={{ transitionProperty: 'opacity, transform' }}
        >
          <img
            src={slide.url}
            alt={slide.title || `Hero Slide ${idx + 1}`}
            className="w-full h-full object-cover brightness-[0.72] contrast-[1.08]"
          />
          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-inverse/80 via-transparent to-inverse/40" />
        </div>
      ))}

      {/* 2. 3-Column Subtle Architectural Grid Overlay (Görseldeki 3 Dikey Kılavuz Çizgisi) */}
      <div className="absolute inset-0 grid grid-cols-3 pointer-events-none z-10">
        <div className="border-r border-surface/10 h-full" />
        <div className="border-r border-surface/10 h-full" />
        <div className="h-full" />
      </div>

      {/* 3. Foreground Hero Typography & CTA (Görseldeki Metin ve Buton) */}
      <div className="relative z-20 w-full h-full flex flex-col items-center justify-center text-center px-6 sm:px-12 max-w-4xl mx-auto">
        {/* Animated Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-sans font-light tracking-tight text-white leading-tight sm:leading-tight mb-4 drop-shadow-md">
          {activeTitle}
        </h1>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm md:text-base text-slate-200/90 font-light max-w-xl mx-auto leading-relaxed mb-8 drop-shadow-sm">
          {activeSubtitle}
        </p>

        {/* Start a Project CTA Button (Lime Green Pill with Arrow Circle) */}
        <button
          type="button"
          onClick={onCtaClick}
          className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#D4F772] hover:bg-[#C2E85A] text-fg font-semibold text-xs transition-all duration-200 shadow-lg shadow-[#D4F772]/20 hover:scale-105 cursor-pointer active:scale-95"
        >
          <span>{ctaText}</span>
          <div className="w-7 h-7 rounded-full bg-inverse/15 group-hover:bg-inverse group-hover:text-[#D4F772] flex items-center justify-center transition-colors">
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </div>
        </button>
      </div>

      {/* 4. Bottom Slide Controls & Indicators */}
      <div className="absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between pointer-events-auto">
        {/* Slide indicators */}
        <div className="flex items-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex ? 'w-8 bg-[#D4F772]' : 'w-2 bg-surface/40 hover:bg-surface/70'
              }`}
            />
          ))}
          <span className="text-[11px] font-mono text-white/70 ml-2">
            0{currentIndex + 1} / 0{slides.length}
          </span>
        </div>

        {/* Nav arrows & Play/Pause */}
        <div className="flex items-center gap-1.5 bg-inverse/50 backdrop-blur-md px-2 py-1 rounded-full border border-surface/10">
          <button
            type="button"
            onClick={handlePrev}
            className="p-1 rounded-full hover:bg-surface/20 text-white/80 transition-colors"
            title="Önceki Fotoğraf"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1 rounded-full hover:bg-surface/20 text-white/80 transition-colors"
            title={isPlaying ? 'Durdur' : 'Oynat'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="p-1 rounded-full hover:bg-surface/20 text-white/80 transition-colors"
            title="Sonraki Fotoğraf"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

