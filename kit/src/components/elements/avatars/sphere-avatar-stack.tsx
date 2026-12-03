// Ported from MyUILibrary (SphereAvatarStack) onto kit tokens.
import * as React from "react";

export interface SphereColor {
  id: string;
  name: string;
  gradient: string;
  highlight: string;
}

export const SPHERE_COLOR_PRESETS: SphereColor[] = [
  {
    id: 'cyan',
    name: 'Cyan Sapphire',
    gradient: 'from-sky-300 via-cyan-400 to-blue-600',
    highlight: 'rgba(255, 255, 255, 0.75)',
  },
  {
    id: 'emerald',
    name: 'Mint Emerald',
    gradient: 'from-emerald-200 via-teal-400 to-emerald-700',
    highlight: 'rgba(255, 255, 255, 0.75)',
  },
  {
    id: 'purple',
    name: 'Violet Amethyst',
    gradient: 'from-pink-300 via-purple-500 to-indigo-700',
    highlight: 'rgba(255, 255, 255, 0.75)',
  },
  {
    id: 'peach',
    name: 'Peach Coral',
    gradient: 'from-yellow-200 via-amber-400 to-rose-500',
    highlight: 'rgba(255, 255, 255, 0.75)',
  },
];

export interface SphereAvatarStackProps {
  spheres?: SphereColor[];
  maxVisible?: number;
  totalCount?: number;
  size?: 'sm' | 'md' | 'lg';
  showCounterVariant?: boolean;
  showSocialProofPill?: boolean;
  socialProofText?: string;
  className?: string;
}

export const SphereAvatarStack: React.FC<SphereAvatarStackProps> = ({
  spheres = SPHERE_COLOR_PRESETS,
  maxVisible = 3,
  totalCount = 5,
  size = 'md',
  showCounterVariant: _showCounterVariant = false,
  showSocialProofPill = false,
  socialProofText: _socialProofText = 'Trusted by 100K+ users.',
  className = '',
}) => {
  const sizeMap = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9 sm:w-10 sm:h-10',
    lg: 'w-12 h-12',
  };

  const currentSize = sizeMap[size];

  const renderSpheres = (count: number, showBadge: boolean) => {
    const visibleSpheres = spheres.slice(0, count);
    const extraCount = totalCount - count;

    return (
      <div className="inline-flex items-center -space-x-2 sm:-space-x-2.5 select-none">
        {visibleSpheres.map((sphere, idx) => (
          <div
            key={sphere.id}
            title={sphere.name}
            className={`relative ${currentSize} rounded-full bg-gradient-to-tr ${sphere.gradient} shadow-md ring-2 ring-black/40 hover:scale-110 hover:z-20 transition-transform duration-200 cursor-pointer overflow-hidden`}
            style={{
              zIndex: idx + 1,
              boxShadow: 'inset -2px -3px 6px rgba(0,0,0,0.4), 0 4px 10px rgba(0,0,0,0.3)',
            }}
          >
            {/* 3D Glossy Specular Light Reflection */}
            <div
              className="absolute top-1 left-1.5 w-3 h-2 rounded-full blur-[0.5px] opacity-80"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 80%)',
              }}
            />
          </div>
        ))}

        {showBadge && extraCount > 0 && (
          <div
            className={`relative ${currentSize} rounded-full bg-[#1C1E24] text-white flex items-center justify-center text-xs font-bold font-sans ring-2 ring-black/40 shadow-md`}
            style={{
              zIndex: count + 1,
            }}
          >
            +{extraCount}
          </div>
        )}
      </div>
    );
  };

  if (showSocialProofPill) {
    return (
      <div
        className={`inline-flex items-center gap-3 px-4 py-2 bg-surface border border-line/90 rounded-full shadow-xs select-none ${className}`}
      >
        {renderSpheres(4, false)}
        <span className="text-xs sm:text-sm font-medium text-fg-body ">
          Trusted by <strong className="font-bold text-fg ">100K+ users.</strong>
        </span>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center space-y-6 ${className}`}>
      {/* Variant 1: Full 4 spheres */}
      <div>{renderSpheres(4, false)}</div>

      {/* Variant 2: 3 spheres + '+2' badge (Görseldeki 2. Satır) */}
      <div>{renderSpheres(maxVisible, true)}</div>
    </div>
  );
};

