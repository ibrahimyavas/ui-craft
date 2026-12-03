// Ported from MyUILibrary (CuratedGalleryHero) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  Palette,
  Upload } from "@/lib/icons";
import { Badge } from "@/components/ui/badge";

export interface GalleryPreset {
  id: string;
  name: string;
  badge: string;
  headline: string;
  subheadline: string;
  mainImage: string;
  floatingImage: string;
  ambientColor: string; // Tailwind gradient color
}

export const GALLERY_PRESETS: GalleryPreset[] = [
  {
    id: 'classic-art',
    name: 'Klasik Suluboya & Yağlıboya (Görsel)',
    badge: 'Küratör Stüdyosu',
    headline: 'A gallery for the work you are proud of.',
    subheadline: 'Collect, arrange, and publish your art in a space that feels like a studio, not a spreadsheet.',
    mainImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop',
    floatingImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=600&auto=format&fit=crop',
    ambientColor: 'from-amber-100/60 via-orange-50/40 to-canvas-subtle/50 dark:from-amber-950/20 ',
  },
  {
    id: 'minimal-architecture',
    name: 'Modern Mimari & Tasarım',
    badge: 'Mimarlık & Form',
    headline: 'Spaces designed for timeless living & clarity.',
    subheadline: 'Showcase spatial design, interior aesthetics, and structural masterpieces with editorial grace.',
    mainImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    floatingImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=600&auto=format&fit=crop',
    ambientColor: 'from-line/60 via-canvas-subtle/40 to-line/50 ',
  },
  {
    id: 'cyber-3d-digital',
    name: '3D Fütüristik & Dijital Sanat',
    badge: 'Yeni Medya & Web3',
    headline: 'Next-generation digital art & chromatic renders.',
    subheadline: 'Present high-fidelity 3D assets, generative algorithms, and shader art in an immersive visual theater.',
    mainImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    floatingImage: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=600&auto=format&fit=crop',
    ambientColor: 'from-purple-200/60 via-indigo-100/40 to-pink-100/50 dark:from-purple-950/40 dark:to-indigo-950',
  },
  {
    id: 'nature-cinematic',
    name: 'Sinematik Doğa & Manzara',
    badge: 'Doğa & Macera',
    headline: 'Capture raw wilderness & boundless horizons.',
    subheadline: 'Curate your photography portfolio with breathtaking vistas, mountain peaks, and cinematic lighting.',
    mainImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop',
    floatingImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=600&auto=format&fit=crop',
    ambientColor: 'from-emerald-100/60 via-teal-50/40 to-sky-100/50 dark:from-emerald-950/30 dark:to-teal-950',
  },
];

export interface CuratedGalleryHeroProps {
  initialPresetId?: string;
  onStartGallery?: () => void;
  onSeeExamples?: () => void;
  className?: string;
}

export const CuratedGalleryHero: React.FC<CuratedGalleryHeroProps> = ({
  initialPresetId = 'classic-art',
  onStartGallery,
  onSeeExamples,
  className = '',
}) => {
  const [activePreset, setActivePreset] = useState<GalleryPreset>(
    GALLERY_PRESETS.find((p) => p.id === initialPresetId) || GALLERY_PRESETS[0]
  );

  // Custom photo overrides
  const [customMainImg, setCustomMainImg] = useState<string>('');
  const [customFloatImg, setCustomFloatImg] = useState<string>('');
  const [showCustomizer, setShowCustomizer] = useState<boolean>(false);

  const currentMainImg = customMainImg.trim() ? customMainImg : activePreset.mainImage;
  const currentFloatImg = customFloatImg.trim() ? customFloatImg : activePreset.floatingImage;

  return (
    <div className={`w-full max-w-7xl mx-auto space-y-4 select-none ${className}`}>
      {/* ========================================================================= */}
      {/* 1. TOP LIVE IMAGE CONTROLLER BAR */}
      {/* ========================================================================= */}
      <div className="p-4 bg-surface/90 backdrop-blur-md border border-line/80 rounded-3xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
            <Palette className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-fg ">
                Resim Değiştirilebilir Sanat Galerisi Hero
              </span>
              <Badge tone="accent" size="sm" casing="normal">{activePreset.badge}</Badge>
            </div>
            <p className="text-xs text-fg-muted ">
              Görseldeki üst üste binen 2 sanat kartının fotoğraflarını ve temasını canlı olarak değiştirin
            </p>
          </div>
        </div>

        {/* Preset Selector Pills */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-canvas-subtle border border-line rounded-2xl">
          {GALLERY_PRESETS.map((preset) => {
            const isSelected = activePreset.id === preset.id && !customMainImg;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setActivePreset(preset);
                  setCustomMainImg('');
                  setCustomFloatImg('');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-surface text-fg shadow-xs font-bold'
                    : 'text-fg-muted hover:text-fg '
                }`}
              >
                {preset.name}
              </button>
            );
          })}

          {/* Toggle Custom URL Inputs */}
          <button
            type="button"
            onClick={() => setShowCustomizer(!showCustomizer)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              showCustomizer
                ? 'bg-amber-500 text-white font-bold'
                : 'text-fg-muted hover:text-fg '
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Özel Resim Yükle</span>
          </button>
        </div>
      </div>

      {/* Optional Custom Image URL Drawer */}
      {showCustomizer && (
        <div className="p-5 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/60 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-fg flex items-center gap-1.5">
              <span>🖼️ 1. Büyük Ana Kart Resim URL'si:</span>
            </label>
            <input
              type="text"
              value={customMainImg}
              onChange={(e) => setCustomMainImg(e.target.value)}
              placeholder="https://images.unsplash.com/... (Ana Resim)"
              className="w-full px-3.5 py-2 rounded-xl bg-surface border border-line text-fg focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono text-[11px]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-fg flex items-center gap-1.5">
              <span>🖼️ 2. Küçük Sağ Kart Resim URL'si:</span>
            </label>
            <input
              type="text"
              value={customFloatImg}
              onChange={(e) => setCustomFloatImg(e.target.value)}
              placeholder="https://images.unsplash.com/... (Küçük Kart)"
              className="w-full px-3.5 py-2 rounded-xl bg-surface border border-line text-fg focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono text-[11px]"
            />
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. THE HERO SECTION (Görseldeki Birebir Tasarım) */}
      {/* ========================================================================= */}
      <div
        className={`relative w-full rounded-3xl overflow-hidden border border-line/80 shadow-xl bg-gradient-to-b ${activePreset.ambientColor} p-8 sm:p-14 lg:p-20 transition-all duration-700`}
      >
        {/* Atmospheric Vignette & Watercolor Ambient Glow in Background */}
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-amber-200/30 dark:bg-amber-500/10 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Serif Headline, Subtitle, Pill Buttons (7 Cols) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-serif font-normal tracking-tight text-fg leading-[1.15]">
              {activePreset.headline}
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-fg-body font-sans max-w-md leading-relaxed">
              {activePreset.subheadline}
            </p>

            {/* Action Buttons (Görseldeki Birebir Butonlar) */}
            <div className="flex items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onStartGallery || (() => alert('Galerinizi oluşturmaya başlayın!'))}
                className="px-6 py-3 rounded-full bg-fg hover:bg-fg/85 text-canvas text-xs sm:text-sm font-bold transition-all shadow-lg active:scale-95 cursor-pointer"
              >
                Start your gallery
              </button>

              <button
                type="button"
                onClick={onSeeExamples || (() => alert('Örnekler açılıyor...'))}
                className="text-xs sm:text-sm font-semibold text-fg hover:text-fg transition-colors cursor-pointer"
              >
                See examples
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Overlapping Floating Art Cards (Görseldeki Birebir 2 Kart) (5 Cols) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end relative pr-4 pb-6">
            {/* Card 1: Large Main Art Card */}
            <div className="relative w-72 sm:w-80 md:w-96 h-[340px] sm:h-[400px] rounded-3xl overflow-hidden border border-surface/80 shadow-2xl bg-surface group cursor-pointer transition-transform duration-500 hover:scale-[1.02]">
              <img
                src={currentMainImg}
                alt="Main Gallery Artwork"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>

            {/* Card 2: Small Overlapping Floating Card (Görseldeki Sağ Altta Binen Kart) */}
            <div className="absolute -bottom-4 -right-2 sm:right-2 md:right-4 w-40 sm:w-48 h-40 sm:h-48 rounded-2xl overflow-hidden border-2 border-surface shadow-[0_20px_40px_rgba(0,0,0,0.25)] bg-surface group cursor-pointer transition-transform duration-500 hover:scale-105 hover:-rotate-1 -rotate-2">
              <img
                src={currentFloatImg}
                alt="Secondary Floating Artwork"
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

