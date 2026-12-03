// Ported from MyUILibrary (PerspectiveCorridorHero) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { CORRIDOR_CARDS, CorridorCardItem } from "@/components/blocks/heroes/corridor.data";
import { Button } from "@/components/ui/button";
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Compass,
  ArrowUpRight } from "@/lib/icons";

export interface PerspectiveCorridorHeroProps {
  headlineTop?: string;
  headlineBottom?: string;
  subtitleTop?: string;
  subtitleBottom?: string;
  cards?: CorridorCardItem[];
  autoplay?: boolean;
}

export const PerspectiveCorridorHero: React.FC<PerspectiveCorridorHeroProps> = ({
  headlineTop = 'Your work,',
  headlineBottom = 'front and centre.',
  subtitleTop = 'A hero that leads with the images instead of describing them.',
  subtitleBottom = 'Swap in your own and the corridor rebuilds around them.',
  cards = CORRIDOR_CARDS,
  autoplay = true,
}) => {
  const [currentIndex, setCurrentIndex] = useState(3);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle Autoplay
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [isPlaying, cards.length]);

  // Handle Interactive Mouse 3D Parallax Tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  const nextCard = () => setCurrentIndex((prev) => (prev + 1) % cards.length);
  const prevCard = () => setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-20 select-none">
      {/* Background Subtle Radial Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-500/10 via-purple-500/5 to-transparent blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* 1. Main Centered Typography Headline Matching the Screenshot */}
        <div className="text-center space-y-2 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-fg tracking-tight leading-[1.1]">
            <span className="block">{headlineTop}</span>
            <span className="block text-fg ">{headlineBottom}</span>
          </h1>
        </div>

        {/* 2. Interactive 3D Perspective Curved Corridor Stage */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative w-full h-[380px] sm:h-[480px] lg:h-[540px] flex items-center justify-center overflow-hidden [perspective:1400px] cursor-grab active:cursor-grabbing"
        >
          {/* Depth Arc Track of 3D Floating Cards */}
          <div
            className="relative w-full h-full flex items-center justify-center transition-transform duration-700 ease-out"
            style={{
              transform: `rotateY(${mouseOffset.x * 12}deg) rotateX(${-mouseOffset.y * 6}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {cards.map((card, idx) => {
              // Calculate relative distance from center card
              const total = cards.length;
              let diff = idx - currentIndex;
              if (diff > total / 2) diff -= total;
              if (diff < -total / 2) diff += total;

              const isCenter = diff === 0;
              const absDiff = Math.abs(diff);

              // 3D curved arch geometry formulas
              const translateX = diff * 220 + Math.sign(diff) * Math.pow(absDiff, 1.3) * 35;
              const translateZ = -Math.pow(absDiff, 1.8) * 160 + 60;
              const rotateY = diff * -18;
              const scale = Math.max(0.45, 1 - absDiff * 0.16);
              const opacity = Math.max(0, 1 - absDiff * 0.28);
              const zIndex = 50 - absDiff;

              return (
                <div
                  key={card.id}
                  onClick={() => setCurrentIndex(idx)}
                  className="absolute transition-all duration-700 ease-out flex flex-col items-center group"
                  style={{
                    transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Card Artwork Frame */}
                  <div
                    className={`relative w-[210px] sm:w-[260px] lg:w-[290px] ${card.aspect} rounded-[28px] overflow-hidden shadow-2xl transition-all duration-500 border border-surface/20`}
                    style={{
                      backgroundImage: card.gradient,
                      boxShadow: isCenter
                        ? '0 30px 60px -15px rgba(0,0,0,0.6), 0 0 0 2px rgba(255,255,255,0.4)'
                        : '0 20px 40px -10px rgba(0,0,0,0.4)',
                    }}
                  >
                    {/* Gloss / Specular Sheen */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-surface/25 pointer-events-none" />

                    {/* Organic Wave Graphic inside Artwork */}
                    <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-md border border-surface/20">
                          {card.category}
                        </span>
                        <div className="w-6 h-6 rounded-full bg-surface/20 backdrop-blur-md flex items-center justify-center text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm sm:text-base font-bold text-white leading-tight drop-shadow-md">
                          {card.title}
                        </h4>
                      </div>
                    </div>
                  </div>

                  {/* Floating Description Tag beneath card (Matching the screenshot text overlays) */}
                  <div
                    className={`mt-3 max-w-[200px] text-center transition-all duration-500 ${
                      isCenter ? 'opacity-100 scale-100' : 'opacity-60 scale-95'
                    }`}
                  >
                    <p className="text-[11px] sm:text-xs font-medium text-fg leading-snug line-clamp-2 drop-shadow-xs">
                      {card.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Left / Right Nav Controls */}
          <button
            onClick={prevCard}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-surface/80 backdrop-blur-xl border border-line text-fg shadow-xl hover:scale-110 transition-all z-40"
            title="Önceki Görsel"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextCard}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-surface/80 backdrop-blur-xl border border-line text-fg shadow-xl hover:scale-110 transition-all z-40"
            title="Sonraki Görsel"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Bottom Corridor Controller Pill */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface/90 backdrop-blur-2xl border border-line/80 shadow-xl z-40">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1 rounded-full text-fg-muted hover:text-blue-600 transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <div className="h-3 w-px bg-line " />
            <span className="text-[11px] font-mono text-fg-muted">
              {currentIndex + 1} / {cards.length}
            </span>
          </div>
        </div>

        {/* 3. Subtitle / Taglines Matching the Exact Screenshot */}
        <div className="text-center space-y-1.5 max-w-2xl mx-auto pt-4">
          <p className="text-sm sm:text-base text-fg-body font-medium">
            {subtitleTop}
          </p>
          <p className="text-xs sm:text-sm text-fg-muted ">
            {subtitleBottom}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex justify-center gap-3 pt-2">
          <Button
            size="md"
            variant="gradient"
            onClick={() => alert('Görsellerinizi yükleyin veya entegre edin!')}
            className="shadow-lg shadow-blue-500/25"
          >
            <ImageIcon className="w-4 h-4 mr-2" /> Kendi Görsellerini Ekle
          </Button>
          <Button
            size="md"
            variant="outline"
            onClick={() => setCurrentIndex((currentIndex + 2) % cards.length)}
          >
            <Compass className="w-4 h-4 mr-2" /> Koridoru Döndür
          </Button>
        </div>
      </div>
    </section>
  );
};

