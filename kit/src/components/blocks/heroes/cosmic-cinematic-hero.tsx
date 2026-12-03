// Ported from MyUILibrary (CosmicCinematicHero) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  ArrowRight,
  Play,
  Image as ImageIcon,
  Sliders } from "@/lib/icons";

export interface BackgroundPreset {
  id: string;
  name: string;
  themeColor: string;
  gradientArc: string;
  ambientGlow: string;
  imageUrl?: string;
  badgeText: string;
  headlineLine1: string;
  headlineLine2: string;
  subheadline: string;
}

export const COSMIC_BACKGROUND_PRESETS: BackgroundPreset[] = [
  {
    id: 'mars-horizon',
    name: 'Mars Horizon Arc (Görseldeki Orijinal)',
    themeColor: '#FF4500',
    gradientArc: 'from-amber-500 via-orange-500 to-rose-600',
    ambientGlow: 'rgba(255, 69, 0, 0.25)',
    imageUrl: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=2000&auto=format&fit=crop',
    badgeText: 'First Commercial Flight to Mars 2026',
    headlineLine1: 'Journey Beyond Earth',
    headlineLine2: 'Into the Cosmos',
    subheadline:
      'Experience the cosmos like never before. Our advanced spacecraft and cutting-edge technology make interplanetary travel accessible, safe, and unforgettable.',
  },
  {
    id: 'deep-nebula',
    name: 'Deep Nebula (Derin Mor Samanyolu)',
    themeColor: '#A855F7',
    gradientArc: 'from-purple-400 via-fuchsia-500 to-indigo-600',
    ambientGlow: 'rgba(168, 85, 247, 0.25)',
    imageUrl: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=2000&auto=format&fit=crop',
    badgeText: 'Next-Gen Orbital Stargazer',
    headlineLine1: 'Explore Deep Space',
    headlineLine2: 'Boundless Wonders',
    subheadline:
      'Pioneering deep sky expeditions to stellar nurseries and uncharted exoplanetary systems with zero-gravity luxury cabins.',
  },
  {
    id: 'earth-orbit',
    name: 'Earth Orbit Sunrise (Mavi Yörünge Doğuşu)',
    themeColor: '#06B6D4',
    gradientArc: 'from-cyan-300 via-blue-500 to-teal-400',
    ambientGlow: 'rgba(6, 182, 212, 0.25)',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop',
    badgeText: 'Low Earth Orbit Expeditions',
    headlineLine1: 'Witness The Blue Marble',
    headlineLine2: 'From Orbit',
    subheadline:
      'Gaze upon 16 sunrises a day from the cupola observatory of our sovereign commercial space station.',
  },
  {
    id: 'cyber-megacity',
    name: 'Cyberpunk Megacity (Siber Şehir & Gece)',
    themeColor: '#EC4899',
    gradientArc: 'from-pink-500 via-rose-500 to-violet-600',
    ambientGlow: 'rgba(236, 72, 153, 0.25)',
    imageUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=2000&auto=format&fit=crop',
    badgeText: 'Hyper-Connected Metropolises',
    headlineLine1: 'The City of Tomorrow',
    headlineLine2: 'Built in Light',
    subheadline:
      'Autonomous transit corridors, vertical green biomes, and architectural marvels shaping the 22nd century skyline.',
  },
  {
    id: 'nordic-aurora',
    name: 'Nordic Aurora (Kuzey Işıkları & Gece)',
    themeColor: '#10B981',
    gradientArc: 'from-emerald-300 via-teal-500 to-cyan-600',
    ambientGlow: 'rgba(16, 185, 129, 0.25)',
    imageUrl: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=2000&auto=format&fit=crop',
    badgeText: 'Geomagnetic Phenomenon 2026',
    headlineLine1: 'Chasing The Lights',
    headlineLine2: 'Across The Arctic',
    subheadline:
      'Immerse in the celestial dance of charged solar particles illuminating glacial fjords and silent tundra nights.',
  },
];

export interface CosmicCinematicHeroProps {
  initialPresetId?: string;
  className?: string;
}

export const CosmicCinematicHero: React.FC<CosmicCinematicHeroProps> = ({
  initialPresetId = 'mars-horizon',
  className = '',
}) => {
  const [activePresetId, setActivePresetId] = useState<string>(initialPresetId);
  const [customImageUrl, setCustomImageUrl] = useState<string>('');
  const [overlayOpacity, setOverlayOpacity] = useState<number>(55);
  const [showAtmosphereArc, setShowAtmosphereArc] = useState<boolean>(true);
  const [showPhotoSelector, setShowPhotoSelector] = useState<boolean>(true);
  const [activeNavTab, setActiveNavTab] = useState<string>('Home');

  const activePreset =
    COSMIC_BACKGROUND_PRESETS.find((p) => p.id === activePresetId) || COSMIC_BACKGROUND_PRESETS[0];

  const currentBackgroundUrl = customImageUrl.trim() || activePreset.imageUrl;

  const partnerLogos = [
    { name: 'Nova', font: 'font-serif tracking-widest uppercase' },
    { name: 'Forge', font: 'font-mono tracking-wider font-extrabold italic' },
    { name: 'Flux', font: 'font-sans tracking-tight font-black' },
    { name: 'Beam', font: 'font-serif italic font-bold' },
    { name: 'echo', font: 'font-mono lowercase font-extrabold' },
  ];

  return (
    <div className={`relative w-full rounded-3xl overflow-hidden bg-black text-white select-none border border-slate-800 shadow-2xl ${className}`}>
      {/* ========================================================================= */}
      {/* 1. ATMOSPHERIC BACKGROUND IMAGE & LASER HORIZON ARC */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Photographic Wallpaper */}
        {currentBackgroundUrl && (
          <img
            src={currentBackgroundUrl}
            alt="Cosmic Background"
            className="w-full h-full object-cover object-center scale-105 transition-all duration-1000 ease-out"
          />
        )}

        {/* Dynamic Dark Gradient Overlay for Maximum Readability */}
        <div
          className="absolute inset-0 bg-black transition-opacity duration-500"
          style={{ opacity: overlayOpacity / 100 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />

        {/* GLOWING LASER HORIZON ARC (Görseldeki Orijinal Kavisli Parlak Işık Yayı) */}
        {showAtmosphereArc && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Ambient Radial Fog */}
            <div
              className="absolute -top-1/4 -right-1/4 w-[1000px] h-[1000px] rounded-full blur-3xl opacity-40 transition-all duration-700"
              style={{ background: activePreset.ambientGlow }}
            />

            {/* Slicing Diagonal Curved Laser Arc */}
            <svg
              className="absolute inset-0 w-full h-full preserve-3d"
              viewBox="0 0 1440 900"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer Wide Blur Ribbon */}
              <path
                d="M-100 80 C 400 60, 950 250, 1500 850"
                stroke="url(#arcGlowGradient)"
                strokeWidth="70"
                strokeLinecap="round"
                className="opacity-40 blur-2xl"
              />
              {/* Mid Core Glow Ribbon */}
              <path
                d="M-100 80 C 400 60, 950 250, 1500 850"
                stroke="url(#arcGlowGradient)"
                strokeWidth="24"
                strokeLinecap="round"
                className="opacity-80 blur-md"
              />
              {/* Intense White-Hot Center Laser Line */}
              <path
                d="M-100 80 C 400 60, 950 250, 1500 850"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
                className="opacity-95"
              />
              <defs>
                <linearGradient id="arcGlowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                  <stop offset="30%" stopColor={activePreset.themeColor} stopOpacity="1" />
                  <stop offset="70%" stopColor="#FFB703" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#FB8500" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 2. PHOTO & ATMOSPHERE CUSTOMIZATION FLOATING CONTROLS */}
      {/* ========================================================================= */}
      <div className="relative z-30 p-4 sm:p-6 flex items-center justify-between gap-4 border-b border-surface/10 bg-black/40 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-fg-subtle">
            Arkaplan & Fotoğraf Seçici
          </span>
        </div>

        {/* Fast Preset Thumbnails / Switcher Pills */}
        <div className="flex items-center gap-2 overflow-x-auto py-1 max-w-2xl">
          {COSMIC_BACKGROUND_PRESETS.map((preset) => {
            const isSelected = activePresetId === preset.id && !customImageUrl;
            return (
              <button
                key={preset.id}
                onClick={() => {
                  setActivePresetId(preset.id);
                  setCustomImageUrl('');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-surface text-fg border-surface shadow-lg font-bold scale-105'
                    : 'bg-surface/5 hover:bg-surface/15 text-fg-subtle border-surface/10'
                }`}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: preset.themeColor }}
                />
                <span>{preset.name.split('(')[0]}</span>
              </button>
            );
          })}

          <button
            onClick={() => setShowPhotoSelector(!showPhotoSelector)}
            className={`p-1.5 rounded-full border transition-colors ${
              showPhotoSelector ? 'bg-surface text-fg border-surface' : 'bg-surface/10 text-white border-surface/20 hover:bg-surface/20'
            }`}
            title="Detaylı Fotoğraf & Saydamlık Ayarları"
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Expanded Custom URL / Opacity Panel */}
      {showPhotoSelector && (
        <div className="relative z-30 px-6 py-3 bg-black/60 backdrop-blur-2xl border-b border-surface/10 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3 flex-1 min-w-[280px]">
            <ImageIcon className="w-4 h-4 text-fg-subtle shrink-0" />
            <input
              type="text"
              value={customImageUrl}
              onChange={(e) => setCustomImageUrl(e.target.value)}
              placeholder="Veya istediğiniz bir fotoğraf URL'si yapıştırın (https://...)"
              className="w-full bg-surface/10 border border-surface/15 rounded-xl px-3 py-1.5 text-xs text-white placeholder:text-fg-subtle focus:outline-none focus:ring-1 focus:ring-surface/40"
            />
            {customImageUrl && (
              <button
                onClick={() => setCustomImageUrl('')}
                className="text-[11px] text-rose-400 hover:underline shrink-0"
              >
                Temizle
              </button>
            )}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {/* Opacity Slider */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-fg-subtle">Karartma:</span>
              <input
                type="range"
                min="0"
                max="90"
                value={overlayOpacity}
                onChange={(e) => setOverlayOpacity(Number(e.target.value))}
                className="w-20 accent-white cursor-pointer"
              />
              <span className="text-[10px] font-mono text-fg-subtle">{overlayOpacity}%</span>
            </div>

            {/* Laser Arc Toggle */}
            <button
              onClick={() => setShowAtmosphereArc(!showAtmosphereArc)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                showAtmosphereArc
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                  : 'bg-surface/5 border-surface/10 text-fg-subtle'
              }`}
            >
              Lazer Işık Yayı: {showAtmosphereArc ? 'Açık' : 'Kapalı'}
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. HERO CONTENT CONTAINER (Görseldeki Birebir Düzen) */}
      {/* ========================================================================= */}
      <div className="relative z-20 min-h-[640px] flex flex-col justify-between p-6 sm:p-12 md:p-16">
        {/* Top Navbar Row */}
        <header className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-surface text-fg flex items-center justify-center font-black text-xs shadow-lg">
              ⌘
            </div>
            <span className="font-bold text-sm tracking-widest uppercase">AETHER</span>
          </div>

          {/* Floating Pill Top Nav */}
          <nav className="flex items-center gap-1 p-1 bg-surface/10 backdrop-blur-xl border border-surface/15 rounded-full text-xs font-semibold">
            {['Home', 'Missions', 'Destinations', 'Technology', 'Book Flight'].map((tab) => {
              const isActive = activeNavTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveNavTab(tab)}
                  className={`px-3.5 py-1.5 rounded-full transition-all ${
                    isActive
                      ? 'bg-surface text-fg font-bold shadow-md'
                      : 'text-fg-subtle hover:text-white hover:bg-surface/10'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </nav>
        </header>

        {/* Center Main Typography & CTA */}
        <div className="max-w-3xl mx-auto text-center space-y-6 my-auto pt-12 pb-8">
          {/* Frosted Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface/10 backdrop-blur-xl border border-surface/20 text-xs text-slate-200 shadow-2xl animate-fade-in">
            <span className="px-1.5 py-0.5 rounded-full bg-surface text-fg font-bold text-[10px] uppercase">
              New
            </span>
            <span>{activePreset.badgeText}</span>
          </div>

          {/* Massive Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08] drop-shadow-2xl">
            {activePreset.headlineLine1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-surface via-canvas-subtle to-slate-300">
              {activePreset.headlineLine2}
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xs sm:text-sm md:text-base text-fg-subtle/90 max-w-xl mx-auto leading-relaxed font-normal">
            {activePreset.subheadline}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-black/80 hover:bg-black text-white text-xs font-bold border border-surface/30 backdrop-blur-xl shadow-2xl hover:scale-105 active:scale-95 transition-all">
              <span>Book Your Journey</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-surface/5 hover:bg-surface/15 text-slate-200 text-xs font-semibold border border-surface/15 backdrop-blur-xl transition-all">
              <span>Watch Launch</span>
              <Play className="w-3 h-3 fill-current" />
            </button>
          </div>
        </div>

        {/* Bottom Partner Logos Section */}
        <div className="w-full pt-10 border-t border-surface/10 space-y-4 text-center">
          <p className="text-[11px] uppercase tracking-widest text-fg-subtle font-medium font-mono">
            Partnering with leading space agencies worldwide
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 text-fg-subtle/80">
            {partnerLogos.map((logo) => (
              <span
                key={logo.name}
                className={`text-lg sm:text-xl tracking-wider hover:text-white transition-colors cursor-pointer ${logo.font}`}
              >
                {logo.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

