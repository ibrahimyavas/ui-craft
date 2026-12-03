// Ported from MyUILibrary (DarkMinimalBioLinkProfileCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  Play,
  Music,
  ChevronRight,
  Globe,
  Disc,
  Headphones } from "@/lib/icons";

export interface SoundTrackItem {
  id: string;
  title: string;
  subtitle: string;
  type: 'disc' | 'radio' | 'wave';
}

export interface DarkMinimalBioLinkProfileCardProps {
  statusBadge?: string;
  name?: string;
  handle?: string;
  role?: string;
  bio?: string;
  avatarUrl?: string;
  monthlyListeners?: string;
  originalScores?: string;
  awardsCount?: string;
  ctaText?: string;
  tracks?: SoundTrackItem[];
  onListenReel?: () => void;
  onTrackSelect?: (track: SoundTrackItem) => void;
  className?: string;
}

export const DEFAULT_TRACKS: SoundTrackItem[] = [
  {
    id: '1',
    title: 'Aurora — original score',
    subtitle: 'Feature film · 2024',
    type: 'disc',
  },
  {
    id: '2',
    title: 'Live from the Funkhaus',
    subtitle: 'Recorded session · 48 min',
    type: 'radio',
  },
  {
    id: '3',
    title: 'Ophir, a moving lake',
    subtitle: 'Original piece · 3.7k plays',
    type: 'wave',
  },
];

export const DarkMinimalBioLinkProfileCard: React.FC<DarkMinimalBioLinkProfileCardProps> = ({
  statusBadge = 'Open to collaboration',
  name = 'Lukas Brandt',
  handle = '@lukasbrandt',
  role = 'Composer & sound designer',
  bio = 'Original scores for film, games, and installations — orchestral pulse, electronic vibe. Based in Berlin.',
  avatarUrl = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
  monthlyListeners = '06M',
  originalScores = '30',
  awardsCount = '11',
  ctaText = 'Listen to the reel',
  tracks = DEFAULT_TRACKS,
  onListenReel,
  onTrackSelect,
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState<'Featured' | 'Exhibition' | 'About'>('Featured');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const handleTrackClick = (track: SoundTrackItem) => {
    setPlayingId(playingId === track.id ? null : track.id);
    onTrackSelect?.(track);
  };

  return (
    <div
      className={`relative w-full max-w-sm sm:max-w-md mx-auto rounded-3xl bg-[#0B0C10] border border-surface/10 text-white p-6 sm:p-7 shadow-2xl overflow-hidden text-center select-none ${className}`}
    >
      {/* 1. Atmospheric Radial Glow behind Avatar */}
      <div
        className="absolute -top-12 left-1/2 -translate-x-1/2 w-64 h-64 bg-surface/[0.07] rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* 2. Top Status Badge Pill */}
      <div className="flex justify-center mb-6 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-medium tracking-wide">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>{statusBadge}</span>
        </div>
      </div>

      {/* 3. Circular Monochrome Avatar */}
      <div className="relative mx-auto w-20 h-20 sm:w-22 sm:h-22 rounded-full overflow-hidden ring-2 ring-surface/20 shadow-xl mb-4 bg-inverse">
        <img
          src={avatarUrl}
          alt={name}
          className="w-full h-full object-cover grayscale contrast-125 brightness-95"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-inverse flex items-center justify-center text-lg font-bold text-fg-subtle -z-10">
          {name.charAt(0)}
        </div>
      </div>

      {/* 4. Name & Verified Badge */}
      <div className="flex items-center justify-center gap-1.5 mb-1">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
          {name}
        </h2>
        {/* Verified starburst icon */}
        <span className="text-fg-subtle" title="Verified artist">
          <svg className="w-4 h-4 fill-current text-white/80" viewBox="0 0 24 24">
            <path d="M12 2l2.4 2.8 3.7-.4 1.3 3.5 3.5 1.3-.4 3.7 2.8 2.4-2.8 2.4.4 3.7-3.5 1.3-1.3 3.5-3.7-.4L12 22l-2.4-2.8-3.7.4-1.3-3.5-3.5-1.3.4-3.7L-1.3 12 1.5 9.6l-.4-3.7 3.5-1.3 1.3-3.5 3.7.4L12 2z" />
          </svg>
        </span>
      </div>

      {/* Handle & Profession */}
      <p className="text-[11px] sm:text-xs text-fg-subtle mb-3 font-mono">
        <span className="text-fg-subtle font-medium">{handle}</span>
        <span className="mx-1.5 opacity-40">·</span>
        <span>{role}</span>
      </p>

      {/* Short Bio */}
      <p className="text-xs text-fg-subtle leading-relaxed font-normal max-w-xs mx-auto mb-6">
        {bio}
      </p>

      {/* 5. Metrics 3-Card Row */}
      <div className="grid grid-cols-3 gap-2.5 mb-6">
        <div className="p-3 rounded-2xl bg-surface/[0.03] border border-surface/5 flex flex-col items-center">
          <span className="text-sm sm:text-base font-bold text-white tracking-tight leading-none mb-1">
            {monthlyListeners}
          </span>
          <span className="text-[9px] sm:text-[10px] text-fg-subtle font-medium">
            Monthly listeners
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-surface/[0.03] border border-surface/5 flex flex-col items-center">
          <span className="text-sm sm:text-base font-bold text-white tracking-tight leading-none mb-1">
            {originalScores}
          </span>
          <span className="text-[9px] sm:text-[10px] text-fg-subtle font-medium">
            Original scores
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-surface/[0.03] border border-surface/5 flex flex-col items-center">
          <span className="text-sm sm:text-base font-bold text-white tracking-tight leading-none mb-1">
            {awardsCount}
          </span>
          <span className="text-[9px] sm:text-[10px] text-fg-subtle font-medium">
            Awards
          </span>
        </div>
      </div>

      {/* 6. Segmented Tabs Capsule */}
      <div className="flex items-center p-1 rounded-full bg-surface/[0.04] border border-surface/10 mb-5">
        {(['Featured', 'Exhibition', 'About'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
              activeTab === tab
                ? 'bg-surface text-fg shadow-md'
                : 'text-fg-subtle hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 7. Track List Items */}
      {activeTab === 'Featured' && (
        <div className="space-y-2.5 mb-6 text-left">
          {tracks.map((track) => {
            const isPlaying = playingId === track.id;
            return (
              <div
                key={track.id}
                onClick={() => handleTrackClick(track)}
                className={`flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer ${
                  isPlaying
                    ? 'bg-surface/[0.08] border-surface/30 shadow-inner'
                    : 'bg-surface/[0.02] border-surface/5 hover:border-surface/15 hover:bg-surface/[0.04]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-surface/[0.05] border border-surface/10 flex items-center justify-center text-fg-subtle">
                    {track.type === 'disc' && <Disc className={`w-3.5 h-3.5 ${isPlaying ? 'animate-spin' : ''}`} />}
                    {track.type === 'radio' && <Headphones className="w-3.5 h-3.5" />}
                    {track.type === 'wave' && <Music className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">
                      {track.title}
                    </h4>
                    <p className="text-[10px] text-fg-subtle">
                      {track.subtitle}
                    </p>
                  </div>
                </div>

                <div className="text-fg-subtle hover:text-white pl-2">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab !== 'Featured' && (
        <div className="py-10 text-xs text-fg-subtle mb-6">
          {activeTab === 'Exhibition' ? 'No active exhibitions.' : bio}
        </div>
      )}

      {/* 8. Full-Width White Pill Action Button */}
      <button
        type="button"
        onClick={onListenReel}
        className="w-full py-3 rounded-full bg-surface hover:bg-line active:scale-[0.98] text-fg font-bold text-xs tracking-wider transition-all duration-200 shadow-xl cursor-pointer flex items-center justify-center gap-2 mb-6"
      >
        <Play className="w-3 h-3 fill-current" />
        <span>{ctaText}</span>
      </button>

      {/* 9. Minimalist Social Icons Row */}
      <div className="flex items-center justify-center gap-5 text-fg-subtle pt-2 border-t border-surface/5">
        <a
          href="#spotify"
          title="Spotify"
          className="hover:text-white transition-colors"
        >
          <Disc className="w-4 h-4" />
        </a>
        <a
          href="#instagram"
          title="Instagram"
          className="hover:text-white transition-colors"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        </a>
        <a
          href="#website"
          title="Website"
          className="hover:text-white transition-colors"
        >
          <Globe className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

// Convenient Export Alias matching image label
export const Profile5 = DarkMinimalBioLinkProfileCard;
