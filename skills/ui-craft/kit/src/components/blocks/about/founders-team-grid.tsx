// Ported from MyUILibrary (FoundersTeamGrid) onto kit tokens.
import * as React from "react";
import {  ArrowRight } from "@/lib/icons";

export interface FounderItem {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  bio?: string;
  profileUrl?: string;
}

export interface FoundersTeamGridProps {
  titleBold?: string;
  titleMuted?: string;
  badgeLabel?: string;
  manifestoText?: string;
  founders?: FounderItem[];
  onViewProfile?: (founder: FounderItem) => void;
  className?: string;
}

export const DEFAULT_FOUNDERS: FounderItem[] = [
  {
    id: 'amara',
    name: 'Amara Okonkwo',
    role: 'CEO & CO-FOUNDER',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80',
    bio: 'Product strategist and former infrastructure operator.',
  },
  {
    id: 'jonas',
    name: 'Jonas Widmark',
    role: 'CTO & CO-FOUNDER',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
    bio: 'Distributed systems architect and open-source maintainer.',
  },
];

export const FoundersTeamGrid: React.FC<FoundersTeamGridProps> = ({
  titleBold = 'Meet the',
  titleMuted = 'Team',
  badgeLabel = 'FOUNDERS',
  manifestoText = 'Two operators turned builders, shipping product with the taste and tempo that earned our earliest customers their next decade of trust.',
  founders = DEFAULT_FOUNDERS,
  onViewProfile,
  className = '',
}) => {
  return (
    <section
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#090A0D] border border-surface/10 text-white p-6 sm:p-10 lg:p-14 shadow-2xl select-none transition-all ${className}`}
    >
      {/* 1. Header Typography */}
      <div className="mb-10 sm:mb-12 text-left">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-none">
          <span>{titleBold}</span>{' '}
          <span className="text-white/30 font-medium">{titleMuted}</span>
        </h2>
      </div>

      {/* 2. Grid Layout: Left Manifesto Column + Founder Cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Column: Founders Badge & Manifesto Paragraph */}
        <div className="md:col-span-4 flex flex-col justify-center text-left pr-0 md:pr-4">
          {/* Founders Dot Badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-[11px] font-mono tracking-widest text-fg-subtle font-semibold uppercase">
              {badgeLabel}
            </span>
          </div>

          {/* Manifesto Text */}
          <p className="text-xs sm:text-sm text-fg-subtle font-normal leading-relaxed">
            {manifestoText}
          </p>
        </div>

        {/* Right Columns: Founder Cards */}
        {founders.map((founder) => (
          <div
            key={founder.id}
            className="md:col-span-4 rounded-2xl bg-surface/[0.03] border border-surface/10 p-3 sm:p-3.5 flex flex-col justify-between group hover:border-surface/20 hover:bg-surface/[0.05] transition-all duration-300"
          >
            {/* Top Portrait with smooth rounded corners */}
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-inverse">
              <img
                src={founder.imageUrl}
                alt={founder.name}
                className="w-full h-full object-cover object-top filter contrast-105 group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-inverse flex items-center justify-center text-xl font-bold text-fg-subtle -z-10">
                {founder.name.charAt(0)}
              </div>
            </div>

            {/* Founder Details */}
            <div className="text-left px-1">
              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                {founder.name}
              </h3>
              <p className="text-[10px] sm:text-[11px] font-mono tracking-wider text-fg-subtle uppercase mt-0.5 mb-4">
                {founder.role}
              </p>

              {/* View Profile Action Row */}
              <button
                type="button"
                onClick={() => onViewProfile?.(founder)}
                className="w-full pt-3 border-t border-surface/5 flex items-center justify-between text-left group/btn cursor-pointer"
              >
                <span className="text-[10px] font-mono tracking-widest text-fg-subtle group-hover/btn:text-white uppercase transition-colors">
                  VIEW PROFILE
                </span>

                {/* Amber/Yellow Action Button */}
                <div className="w-7 h-7 rounded-lg bg-amber-400 group-hover/btn:bg-amber-300 active:scale-95 text-fg flex items-center justify-center transition-all shadow-md">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Convenient Export Alias matching image label
export const About6 = FoundersTeamGrid;

