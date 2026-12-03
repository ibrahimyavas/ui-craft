// Ported from MyUILibrary (WorkSmarterShipFasterHero) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {  Check,  Image as ImageIcon } from "@/lib/icons";

export interface Hero6PhotoPreset {
  id: string;
  label: string;
  url: string;
  category?: string;
}

export const HERO_6_PHOTO_PRESETS: Hero6PhotoPreset[] = [
  {
    id: 'office-sunset',
    label: 'Ofis & Geliştiriciler (Görseldeki)',
    url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop&q=80',
    category: 'Ofis & Çalışma',
  },
  {
    id: 'modern-workspace',
    label: 'Modern Camlı Gökdelen Çalışma Masası',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000&auto=format&fit=crop&q=80',
    category: 'Ofis & Çalışma',
  },
  {
    id: 'code-developer',
    label: 'Kodlama & Gece Geliştirici Ortamı',
    url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1000&auto=format&fit=crop&q=80',
    category: 'Kod & Mühendislik',
  },
  {
    id: 'minimalist-desk',
    label: 'Minimalist İskandinav Tasarım Masası',
    url: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=1000&auto=format&fit=crop&q=80',
    category: 'Minimalist',
  },
  {
    id: 'creative-studio',
    label: 'Kreatif Tasarım & Donanım Stüdyosu',
    url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1000&auto=format&fit=crop&q=80',
    category: 'Stüdyo',
  },
];

export interface WorkSmarterShipFasterHeroProps {
  headlineWhite?: string;
  headlineMuted?: string;
  description?: string;
  emailPlaceholder?: string;
  ctaButtonText?: string;
  imageUrl?: string;
  imageAlt?: string;
  showPhotoSwitcher?: boolean;
  onEmailSubmit?: (email: string) => void;
  className?: string;
}

export const WorkSmarterShipFasterHero: React.FC<WorkSmarterShipFasterHeroProps> = ({
  headlineWhite = 'Work smarter.',
  headlineMuted = 'Ship faster.',
  description = 'The #1 project tool trusted by developers.',
  emailPlaceholder = 'Enter your email address',
  ctaButtonText = 'Get Started',
  imageUrl,
  imageAlt = 'Developers working in modern office',
  showPhotoSwitcher = false,
  onEmailSubmit,
  className = '',
}) => {
  const [currentImage, setCurrentImage] = useState<string>(
    imageUrl || HERO_6_PHOTO_PRESETS[0].url
  );
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Sync if parent prop changes
  const activeImage = imageUrl || currentImage;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    onEmailSubmit?.(email);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      className={`relative w-full rounded-3xl bg-[#090A0F] border border-surface/10 text-white overflow-hidden p-6 sm:p-12 lg:p-16 shadow-2xl ${className}`}
    >
      {/* Background ambient lighting */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 lg:gap-12">
        {/* Left Column: Typography & Email Form */}
        <div className="w-full md:w-1/2 flex flex-col items-start text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">
            <span className="text-white block">{headlineWhite}</span>
            <span className="text-fg-subtle block font-semibold">{headlineMuted}</span>
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-fg-subtle max-w-md font-normal">
            {description}
          </p>

          {/* Email Capture Pill Input */}
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md mt-8 bg-surface rounded-full p-1.5 pl-4 sm:pl-5 flex items-center justify-between gap-2 shadow-2xl border border-surface/20 transition-all focus-within:ring-2 focus-within:ring-blue-500/50"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={emailPlaceholder}
              className="w-full bg-transparent text-fg placeholder:text-fg-subtle text-xs sm:text-sm outline-none font-medium"
              required
            />

            <button
              type="submit"
              className="shrink-0 bg-black hover:bg-inverse active:scale-95 text-white font-semibold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all cursor-pointer shadow-md flex items-center gap-1.5"
            >
              {submitted ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Subscribed!</span>
                </>
              ) : (
                <span>{ctaButtonText}</span>
              )}
            </button>
          </form>
        </div>

        {/* Center Vertical Divider (As seen in screenshot) */}
        <div className="hidden md:block w-px h-52 lg:h-64 bg-surface/10 self-center mx-2 shrink-0" />

        {/* Right Column: Interchangeable Photo Card */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <div className="relative w-full max-w-md aspect-[4/3] sm:aspect-[4/3] lg:aspect-[5/4] rounded-3xl overflow-hidden shadow-2xl border border-surface/15 group">
            <img
              src={activeImage}
              alt={imageAlt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Subtle inner shadow rim */}
            <div className="absolute inset-0 ring-1 ring-inset ring-surface/10 rounded-3xl pointer-events-none" />

            {/* Quick In-Component Photo Switcher Overlay (If enabled) */}
            {showPhotoSwitcher && (
              <div className="absolute bottom-3 left-3 right-3 p-2 bg-black/70 backdrop-blur-md rounded-2xl border border-surface/15 flex items-center justify-between gap-1.5 text-[11px]">
                <span className="text-white/80 font-semibold px-1 flex items-center gap-1">
                  <ImageIcon className="w-3 h-3 text-amber-400" /> Fotoğrafı Değiştir:
                </span>
                <div className="flex items-center gap-1">
                  {HERO_6_PHOTO_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setCurrentImage(preset.url)}
                      title={preset.label}
                      className={`w-6 h-6 rounded-lg overflow-hidden border transition-transform cursor-pointer ${
                        activeImage === preset.url ? 'border-amber-400 scale-110 shadow-xs' : 'border-surface/30 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
