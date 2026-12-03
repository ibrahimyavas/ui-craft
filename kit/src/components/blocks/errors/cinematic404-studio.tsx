// Ported from MyUILibrary (Cinematic404Studio) onto kit tokens.
import * as React from "react";
import { useState, useEffect } from "react";
import {
  Home,
  Compass,
  Search,
  RotateCcw,
  Terminal,
  HelpCircle } from "@/lib/icons";
import { Badge } from "@/components/ui/badge";

export type Error404Preset =
  | 'obsidian-metallic'
  | 'cosmic-singularity'
  | 'cyber-glitch'
  | 'glass-radar';

export interface Cinematic404StudioProps {
  initialPreset?: Error404Preset;
  onGoHome?: () => void;
  onExplore?: () => void;
  className?: string;
}

export const Cinematic404Studio: React.FC<Cinematic404StudioProps> = ({
  initialPreset = 'obsidian-metallic',
  onGoHome,
  onExplore,
  className = '',
}) => {
  const [selectedPreset, setSelectedPreset] = useState<Error404Preset>(initialPreset);
  const [errorCode] = useState<'404' | '500' | '403'>('404');
  const [searchQuery, setSearchQuery] = useState('');
  const [glitchActive, setGlitchActive] = useState(false);

  // Trigger glitch animation every 4 seconds when in cyber mode
  useEffect(() => {
    if (selectedPreset !== 'cyber-glitch') return;
    const interval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 800);
    }, 3500);
    return () => clearInterval(interval);
  }, [selectedPreset]);

  const errorTitles = {
    '404': {
      title: "The page you're looking for might have been moved or doesn't exist.",
      badge: 'Page Not Found',
    },
    '500': {
      title: 'Our servers encountered an unexpected issue while processing your request.',
      badge: 'Internal Server Error',
    },
    '403': {
      title: "You do not have administrative permission to access this restricted zone.",
      badge: 'Access Forbidden',
    },
  };

  return (
    <div className={`space-y-6 max-w-6xl mx-auto select-none ${className}`}>
      {/* 1. CONTROL STUDIO TOOLBAR: Preset Switcher, Error Code, Actions */}
      <div className="p-4 sm:p-5 bg-surface border border-line/80 rounded-3xl shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-fg flex items-center justify-center text-canvas font-bold text-xs">
            404
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-fg ">
                404 Hata Sayfası Stüdyosu
              </span>
              <Badge tone="accent" size="sm" casing="normal">4 Estetik Şablon</Badge>
            </div>
            <p className="text-xs text-fg-muted">
              Görseldeki metalik krom fade ve alternatif fütüristik hata ekranları
            </p>
          </div>
        </div>

        {/* Preset Selector Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-canvas-subtle border border-line rounded-2xl">
          <button
            type="button"
            onClick={() => setSelectedPreset('obsidian-metallic')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedPreset === 'obsidian-metallic'
                ? 'bg-surface text-fg shadow-xs font-bold'
                : 'text-fg-muted hover:text-fg '
            }`}
          >
            🖤 Obsidyen Metalik (Görsel)
          </button>
          <button
            type="button"
            onClick={() => setSelectedPreset('cosmic-singularity')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedPreset === 'cosmic-singularity'
                ? 'bg-surface text-fg shadow-xs font-bold'
                : 'text-fg-muted hover:text-fg '
            }`}
          >
            🌌 Kozmik Karadelik
          </button>
          <button
            type="button"
            onClick={() => setSelectedPreset('cyber-glitch')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedPreset === 'cyber-glitch'
                ? 'bg-surface text-fg shadow-xs font-bold'
                : 'text-fg-muted hover:text-fg '
            }`}
          >
            ⚡ Siber Glitch
          </button>
          <button
            type="button"
            onClick={() => setSelectedPreset('glass-radar')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedPreset === 'glass-radar'
                ? 'bg-surface text-fg shadow-xs font-bold'
                : 'text-fg-muted hover:text-fg '
            }`}
          >
            ❄️ Buzlu Cam & Arama
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. THE 404 CANVAS SCREEN */}
      {/* ========================================================================= */}
      <div className="relative min-h-[520px] sm:min-h-[580px] rounded-3xl overflow-hidden flex flex-col items-center justify-center text-center p-8 sm:p-14 shadow-2xl transition-all duration-700">

        {/* ----------------------------------------------------------------------- */}
        {/* PRESET 1: OBSIDIAN METALLIC CHROME (Görseldeki Birebir Tasarım) */}
        {/* ----------------------------------------------------------------------- */}
        {selectedPreset === 'obsidian-metallic' && (
          <div className="absolute inset-0 bg-[#06080D] text-white flex flex-col items-center justify-center p-8">
            {/* Subtle Center Radial Glow */}
            <div className="absolute w-[450px] h-[450px] rounded-full bg-inverse/20 blur-[100px] pointer-events-none" />

            {/* Giant 404 with Metallic Fade Effect (Görseldeki Beyazdan Gölgeli Griliğe Degrade) */}
            <div className="relative z-10 space-y-4 max-w-lg mx-auto">
              <h1
                className="text-8xl sm:text-9xl md:text-[160px] font-black tracking-tighter leading-none select-none"
                style={{
                  background: 'linear-gradient(180deg, #FFFFFF 0%, #E2E8F0 25%, #64748B 65%, #0F172A 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 15px 30px rgba(0, 0, 0, 0.9))',
                }}
              >
                {errorCode}
              </h1>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm text-fg-subtle max-w-sm mx-auto leading-relaxed">
                {errorTitles[errorCode].title}
              </p>

              {/* Action Buttons (Görseldeki Birebir 2 Kapsül Düğme) */}
              <div className="flex items-center justify-center gap-3 pt-4">
                {/* [ ⌂ Go Home ] */}
                <button
                  type="button"
                  onClick={onGoHome || (() => alert('Anasayfaya yönlendiriliyor...'))}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface hover:bg-canvas-subtle text-fg text-xs font-bold transition-all shadow-lg active:scale-95 cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Go Home</span>
                </button>

                {/* [ 🧭 Explore ] */}
                <button
                  type="button"
                  onClick={onExplore || (() => alert('Keşfet sayfasına yönlendiriliyor...'))}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181C26] hover:bg-[#232938] border border-slate-800 text-slate-200 text-xs font-semibold transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Explore</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------------- */}
        {/* PRESET 2: COSMIC SINGULARITY & ORBITAL DRIFT */}
        {/* ----------------------------------------------------------------------- */}
        {selectedPreset === 'cosmic-singularity' && (
          <div className="absolute inset-0 bg-[#030308] text-white flex flex-col items-center justify-center p-8 overflow-hidden">
            {/* Spinning Accretion Disk Glow */}
            <div className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-amber-500/20 via-purple-600/30 to-blue-500/20 blur-[90px] animate-pulse pointer-events-none" />
            <div className="absolute w-80 h-80 rounded-full border border-purple-500/20 animate-spin" style={{ animationDuration: '25s' }} />
            <div className="absolute w-96 h-96 rounded-full border border-blue-500/10 animate-spin" style={{ animationDuration: '40s' }} />

            <div className="relative z-10 space-y-4 max-w-md">
              <Badge tone="violet" size="sm" casing="normal">
                🛰️ Derin Uzay Sinyal Kaybı
              </Badge>

              <h1 className="text-8xl sm:text-9xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-surface via-purple-200 to-purple-900 leading-none">
                {errorCode}
              </h1>

              <p className="text-xs sm:text-sm text-purple-200/70 leading-relaxed">
                Bu koordinatlarda herhangi bir gezegen veya rota bulunamadı. Gravitasyonel alandan çıkış yapın.
              </p>

              <div className="flex items-center justify-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={onGoHome || (() => alert('Ana Üsse Dönüş Yapılıyor...'))}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-lg shadow-purple-900/50 cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Ana Üsse Dön</span>
                </button>
                <button
                  type="button"
                  onClick={onExplore || (() => alert('Yeni Rota Taranıyor...'))}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-950/60 border border-purple-800/80 text-purple-200 text-xs font-semibold hover:bg-purple-900/60 transition-all cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Galaksi Haritası</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------------- */}
        {/* PRESET 3: CYBER GLITCH TERMINAL */}
        {/* ----------------------------------------------------------------------- */}
        {selectedPreset === 'cyber-glitch' && (
          <div className="absolute inset-0 bg-[#0B0F19] text-emerald-400 font-mono flex flex-col items-center justify-center p-8 overflow-hidden">
            {/* Scanline CRT overlay */}
            <div
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, #000, #000 2px, transparent 2px, transparent 4px)',
              }}
            />

            <div className="relative z-10 space-y-4 max-w-lg text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-950/80 border border-emerald-800 text-[11px] text-emerald-400">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                <span>ERR_ROUTING_NULL_POINTER</span>
              </div>

              {/* Glitch Animated 404 Text */}
              <h1
                className={`text-8xl sm:text-9xl font-black tracking-widest leading-none ${
                  glitchActive ? 'translate-x-1 text-cyan-400 skew-x-6' : 'text-emerald-400'
                }`}
                style={{
                  textShadow: glitchActive
                    ? '-3px 0 #ff0055, 3px 0 #00ffff'
                    : '0 0 20px rgba(52, 211, 153, 0.4)',
                }}
              >
                {errorCode}
              </h1>

              <p className="text-xs text-fg-subtle leading-relaxed font-sans max-w-sm mx-auto">
                Hedef bellek adresi serbest bırakılmış veya hiç tahsis edilmemiş. Sistem çekirdeği güvenli modda.
              </p>

              <div className="flex items-center justify-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={onGoHome || (() => alert('Terminal Yeniden Başlatılıyor...'))}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-fg font-bold text-xs transition-all shadow-lg shadow-emerald-500/20 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Sistemi Yeniden Başlat</span>
                </button>
                <button
                  type="button"
                  onClick={onExplore || (() => alert('Konsol Açılıyor...'))}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-inverse border border-emerald-800/80 text-emerald-400 text-xs font-semibold hover:bg-slate-850 transition-all cursor-pointer"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Hata Günlüğü (Logs)</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------------- */}
        {/* PRESET 4: FROSTED GLASS & INTEGRATED RECOVERY SEARCH */}
        {/* ----------------------------------------------------------------------- */}
        {selectedPreset === 'glass-radar' && (
          <div className="absolute inset-0 bg-canvas-subtle text-fg flex flex-col items-center justify-center p-8">
            <div className="relative z-10 w-full max-w-md p-8 sm:p-10 rounded-3xl bg-surface/80 backdrop-blur-xl border border-line/90 shadow-2xl space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
                <HelpCircle className="w-6 h-6" />
              </div>

              <div className="space-y-1 text-center">
                <span className="text-3xl font-black font-mono tracking-tight text-blue-600 dark:text-blue-400">
                  {errorCode}
                </span>
                <h3 className="text-base font-bold text-fg ">
                  Aradığınız Sayfa Bulunamadı
                </h3>
                <p className="text-xs text-fg-muted ">
                  Doğrudan gitmek istediğiniz modülü veya başlığı yazın:
                </p>
              </div>

              {/* Search Bar Input */}
              <div className="relative">
                <Search className="w-4 h-4 text-fg-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Modül veya sayfa adı ara (örn: Dashboard, Hero)..."
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-line bg-surface-muted text-fg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Suggested Quick Links */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs">
                <button
                  type="button"
                  onClick={onGoHome}
                  className="px-3 py-1.5 rounded-lg bg-canvas-subtle hover:bg-line text-fg transition-colors"
                >
                  🏠 Anasayfa
                </button>
                <button
                  type="button"
                  onClick={onExplore}
                  className="px-3 py-1.5 rounded-lg bg-canvas-subtle hover:bg-line text-fg transition-colors"
                >
                  📊 Dashboard
                </button>
                <button
                  type="button"
                  onClick={onExplore}
                  className="px-3 py-1.5 rounded-lg bg-canvas-subtle hover:bg-line text-fg transition-colors"
                >
                  🔍 Filtreler
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

