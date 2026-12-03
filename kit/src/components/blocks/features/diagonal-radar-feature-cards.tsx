// Ported from MyUILibrary (DiagonalRadarFeatureCards) onto kit tokens.
import * as React from "react";
import {    Image as ImageIcon } from "@/lib/icons";

export interface DiagonalRadarFeatureCardsProps {
  card1Title?: string;
  card1Desc?: string;
  card2Title?: string;
  card2Desc?: string;
  className?: string;
}

export const DiagonalRadarFeatureCards: React.FC<DiagonalRadarFeatureCardsProps> = ({
  card1Title = 'Every tool one place',
  card1Desc = 'A shared workspace for everything you touch during the day, from briefs and comments to drafts and approvals.',
  card2Title = 'Publish work and share it',
  card2Desc = 'The first platform that puts your whole world into a single, clean visual stream. Your audience connects you directly with no middle steps.',
  className = '',
}) => {
  // Wireframe Radar Component
  const renderRadarGraphic = () => (
    <div className="relative w-full h-48 sm:h-56 rounded-2xl bg-[#111218] border border-surface/10 flex items-center justify-center overflow-hidden">
      {/* Concentric Radar Rings */}
      <div className="absolute w-44 h-44 rounded-full border border-surface/10" />
      <div className="absolute w-32 h-32 rounded-full border border-surface/15" />
      <div className="absolute w-20 h-20 rounded-full border border-surface/20 bg-surface/[0.02]" />

      {/* Crosshair Lines */}
      <div className="absolute w-full h-[1px] bg-surface/10" />
      <div className="absolute h-full w-[1px] bg-surface/10" />

      {/* 45-degree diagonal rays */}
      <div className="absolute w-full h-[1px] bg-surface/5 rotate-45" />
      <div className="absolute w-full h-[1px] bg-surface/5 -rotate-45" />

      {/* Center Image Placeholder Badge */}
      <div className="relative z-10 w-10 h-10 rounded-xl bg-surface/10 border border-surface/20 flex items-center justify-center text-fg-subtle backdrop-blur-sm shadow-inner">
        <ImageIcon className="w-5 h-5 opacity-70" />
      </div>

      {/* Radar sweep beam animation */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-transparent opacity-40 pointer-events-none" />
    </div>
  );

  return (
    <section
      className={`w-full rounded-3xl bg-[#08090C] border border-surface/10 text-white p-6 sm:p-12 lg:p-14 shadow-2xl flex flex-col gap-6 select-none ${className}`}
    >
      {/* Card 1: Radar on Left, Text on Right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center p-6 sm:p-8 rounded-2xl bg-[#0D0E14] border border-surface/5 hover:border-surface/15 transition-all">
        <div className="w-full">
          {renderRadarGraphic()}
        </div>

        <div className="flex flex-col justify-center text-left">
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {card1Title}
          </h3>
          <p className="mt-2.5 text-xs sm:text-sm text-fg-subtle leading-relaxed font-normal">
            {card1Desc}
          </p>
        </div>
      </div>

      {/* Card 2: Text on Left, Radar on Right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center p-6 sm:p-8 rounded-2xl bg-[#0D0E14] border border-surface/5 hover:border-surface/15 transition-all">
        <div className="flex flex-col justify-center text-left order-2 md:order-1">
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {card2Title}
          </h3>
          <p className="mt-2.5 text-xs sm:text-sm text-fg-subtle leading-relaxed font-normal">
            {card2Desc}
          </p>
        </div>

        <div className="w-full order-1 md:order-2">
          {renderRadarGraphic()}
        </div>
      </div>
    </section>
  );
};

