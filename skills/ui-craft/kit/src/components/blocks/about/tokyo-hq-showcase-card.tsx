// Ported from MyUILibrary (TokyoHqShowcaseCard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { MapPin } from "@/lib/icons";

export interface LocationStat {
  value: string;
  label: string;
}

export interface LocationData {
  id: string;
  city: string;
  tagline: string;
  mainImage: string;
  secondaryImage: string;
  statsTitle?: string;
  stats: LocationStat[];
}

export interface TokyoHqShowcaseCardProps {
  locations?: LocationData[];
  activeLocationId?: string;
  onLocationChange?: (locationId: string) => void;
  className?: string;
}

export const DEFAULT_LOCATIONS: LocationData[] = [
  {
    id: 'tokyo',
    city: 'HQ_Tokyo',
    tagline: 'Minato City, Tokyo',
    mainImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600&auto=format&fit=crop&q=80',
    statsTitle: 'ALL STATS',
    stats: [
      { value: '250+', label: 'TEAM MEMBERS' },
      { value: '45K sqft', label: 'WORKPLACE AREA' },
    ],
  },
  {
    id: 'berlin',
    city: 'HQ_Berlin',
    tagline: 'Mitte, Berlin',
    mainImage: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&auto=format&fit=crop&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&auto=format&fit=crop&q=80',
    statsTitle: 'ALL STATS',
    stats: [
      { value: '180+', label: 'TEAM MEMBERS' },
      { value: '32K sqft', label: 'WORKPLACE AREA' },
    ],
  },
  {
    id: 'sf',
    city: 'HQ_SanFrancisco',
    tagline: 'SoMa, San Francisco',
    mainImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&auto=format&fit=crop&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80',
    statsTitle: 'ALL STATS',
    stats: [
      { value: '320+', label: 'TEAM MEMBERS' },
      { value: '60K sqft', label: 'WORKPLACE AREA' },
    ],
  },
];

export const TokyoHqShowcaseCard: React.FC<TokyoHqShowcaseCardProps> = ({
  locations = DEFAULT_LOCATIONS,
  activeLocationId = 'tokyo',
  onLocationChange,
  className = '',
}) => {
  const [currentId, setCurrentId] = useState(activeLocationId);

  const currentLocation =
    locations.find((loc) => loc.id === currentId) || locations[0];

  const handleSelectLocation = (id: string) => {
    setCurrentId(id);
    onLocationChange?.(id);
  };

  return (
    <div
      className={`relative w-full max-w-4xl mx-auto rounded-3xl bg-[#090A0E] border border-surface/10 text-white overflow-hidden shadow-2xl select-none ${className}`}
    >
      {/* 1. Main Background Architectural Photo */}
      <div className="relative w-full h-[420px] sm:h-[500px] overflow-hidden">
        <img
          src={currentLocation.mainImage}
          alt={currentLocation.city}
          className="w-full h-full object-cover brightness-60 contrast-110 transition-all duration-700 ease-out"
        />

        {/* Ambient Dark Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/60 pointer-events-none" />

        {/* Top Controls: City Switcher Tabs */}
        <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 flex items-center gap-2">
          {locations.map((loc) => (
            <button
              key={loc.id}
              type="button"
              onClick={() => handleSelectLocation(loc.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer backdrop-blur-md ${
                currentId === loc.id
                  ? 'bg-surface text-fg font-semibold shadow-lg'
                  : 'bg-black/40 text-fg-subtle hover:text-white border border-surface/15 hover:bg-black/60'
              }`}
            >
              {loc.id.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Bottom-Left Main City Typography */}
        <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 z-20 text-left">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-mono tracking-tight text-white font-medium drop-shadow-md">
            {currentLocation.city}
          </h2>
          <p className="text-xs sm:text-sm text-fg-subtle mt-1.5 flex items-center gap-1.5 font-light">
            <MapPin className="w-3.5 h-3.5 text-fg-subtle" />
            <span>{currentLocation.tagline}</span>
          </p>
        </div>

        {/* Right Floating Stack (Secondary Card + Stats Tile) */}
        <div className="absolute top-6 sm:top-8 right-6 sm:right-8 z-20 flex flex-col gap-3.5 w-44 sm:w-56">
          {/* Top Floating Secondary Photo Card */}
          <div className="relative rounded-2xl overflow-hidden border border-surface/20 shadow-2xl h-28 sm:h-36 group">
            <img
              src={currentLocation.secondaryImage}
              alt={`${currentLocation.city} interior`}
              className="w-full h-full object-cover brightness-90 group-hover:scale-105 transition-transform duration-500"
            />
            {/* Small City Pill on Photo */}
            <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-surface/20 text-[10px] font-mono text-white/90">
              Tokyo
            </div>
          </div>

          {/* Bottom Floating Stats Tile */}
          <div className="p-4 sm:p-5 rounded-2xl bg-black/65 backdrop-blur-xl border border-surface/15 shadow-2xl text-left space-y-3">
            <div className="text-[9px] font-mono tracking-widest text-fg-subtle uppercase font-semibold">
              {currentLocation.statsTitle || 'ALL STATS'}
            </div>

            {currentLocation.stats.map((stat, idx) => (
              <div key={idx} className="border-t border-surface/10 pt-2 first:border-0 first:pt-0">
                <span className="block text-base sm:text-xl font-bold tracking-tight text-white leading-none">
                  {stat.value}
                </span>
                <span className="text-[9px] sm:text-[10px] text-fg-subtle font-mono tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Alias matching image label
export const About3 = TokyoHqShowcaseCard;

