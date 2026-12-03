// Ported from MyUILibrary (TactileCanvasCards) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  ArrowUpRight,
  Maximize2 } from "@/lib/icons";

export interface TactileCardItem {
  id: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  icon?: React.ReactNode;
  aspectRatio?: string;
  tag?: string;
  customContent?: React.ReactNode;
}

export interface TactileCanvasCardsProps {
  title?: string;
  subtitle?: string;
  cards?: TactileCardItem[];
  mode?: 'blank-minimal' | 'feature-content' | 'pricing-tiers' | 'showcase-media';
  onCardClick?: (index: number) => void;
}

export const DEFAULT_TACTILE_CARDS: TactileCardItem[] = [
  {
    id: 't-card-1',
    badge: '01',
    title: 'Minimalist Structure',
    subtitle: 'Pure Form',
    description: 'Clean geometry with multi-layered soft diffused ambient drop shadows.',
    tag: 'Design',
  },
  {
    id: 't-card-2',
    badge: '02',
    title: 'Tactile Elevation',
    subtitle: 'Deep Depth',
    description: 'Subtle tactile elevation that lifts seamlessly on interaction.',
    tag: 'Tactile',
  },
  {
    id: 't-card-3',
    badge: '03',
    title: 'Adaptive Surface',
    subtitle: 'Universal',
    description: 'Seamless integration with both light cream and dark canvas tones.',
    tag: 'Responsive',
  },
];

export const TactileCanvasCards: React.FC<TactileCanvasCardsProps> = ({
  title,
  subtitle,
  cards = DEFAULT_TACTILE_CARDS,
  mode: initialMode = 'blank-minimal',
  onCardClick,
}) => {
  const [activeMode, setActiveMode] = useState(initialMode);
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

  return (
    <section className="py-12 lg:py-20 max-w-6xl mx-auto px-4 sm:px-6 select-none">
      {/* Top Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-2">
          <Badge tone="accent" size="sm" casing="normal">
            Minimalist 3-Kart Dizilimi
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-fg tracking-tight">
            {title || 'Tactile Soft Elevated Cards'}
          </h2>
          <p className="text-xs sm:text-sm text-fg-muted max-w-xl">
            {subtitle || 'Görseldeki gibi doğal gölgeli, yumuşak köşeli ve temiz 3’lü kart düzeni.'}
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center p-1 bg-canvas-subtle rounded-2xl border border-line text-xs">
          {[
            { id: 'blank-minimal', label: 'Sade / Boş (Fotoğraftaki)' },
            { id: 'feature-content', label: 'İçerikli Kartlar' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveMode(m.id as any)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                activeMode === m.id
                  ? 'bg-surface text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-fg-muted hover:text-fg '
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Card Trio Stage Exactly Matching the User Screenshot */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {cards.slice(0, 3).map((card, idx) => {
          const isSelected = activeCardIndex === idx;

          return (
            <div
              key={card.id}
              onClick={() => {
                setActiveCardIndex(idx);
                onCardClick?.(idx);
              }}
              className={`group relative aspect-[3/3.8] sm:aspect-[3/4] rounded-[24px] transition-all duration-500 cursor-pointer flex flex-col justify-between p-7 ${
                /* Exact light & dark surface with multi-level soft shadow */
                'bg-[#F6F7F9] border border-line/60 '
              } hover:-translate-y-2`}
              style={{
                /* Natural tactile diffused drop shadow matching screenshot */
                boxShadow: isSelected
                  ? '0 30px 60px -15px rgba(0, 0, 0, 0.16), 0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 0 0 2px rgba(59, 130, 246, 0.5)'
                  : '0 20px 45px -12px rgba(0, 0, 0, 0.12), 0 6px 18px -4px rgba(0, 0, 0, 0.06)',
              }}
            >
              {/* Subtle inner highlight rim */}
              <div className="absolute inset-0 rounded-[24px] ring-1 ring-inset ring-surface/60 pointer-events-none" />

              {/* Blank Minimal Mode (As seen in the pure screenshot) */}
              {activeMode === 'blank-minimal' ? (
                <div className="w-full h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[10px] font-mono font-bold text-fg-subtle px-2 py-0.5 rounded-full bg-line/50 ">
                      Card 0{idx + 1}
                    </span>
                    <Maximize2 className="w-4 h-4 text-fg-subtle" />
                  </div>

                  <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity space-y-1">
                    <span className="text-xs font-bold text-fg-body ">
                      Boş Tactile Kart
                    </span>
                    <p className="text-[10px] text-fg-subtle">İçerik veya görsel eklenebilir</p>
                  </div>

                  <div className="flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="w-6 h-1 rounded-full bg-line-strong " />
                  </div>
                </div>
              ) : (
                /* Feature Content Mode */
                <div className="w-full h-full flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-2xl bg-surface border border-line/60 shadow-xs flex items-center justify-center text-xs font-bold text-fg ">
                      {card.badge || `0${idx + 1}`}
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-full">
                      {card.tag || 'Module'}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-fg-subtle uppercase tracking-wider block">
                      {card.subtitle}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-fg leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs text-fg-muted leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-line/60 flex items-center justify-between text-xs font-bold text-fg group-hover:text-blue-600 transition-colors">
                    <span>Detayları Gör</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

