// Ported from MyUILibrary (ShaderFeatureCards) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  Star,
  Zap,
  Wrench,
  Smartphone,
  ChevronRight } from "@/lib/icons";
import { SHADER_FEATURE_CARDS, ShaderFeatureCardItem } from "@/components/blocks/features/shader-cards.data";

export interface ShaderFeatureCardsProps {
  cards?: ShaderFeatureCardItem[];
  title?: string;
  subtitle?: string;
  onCardClick?: (card: ShaderFeatureCardItem) => void;
}

export const ShaderFeatureCards: React.FC<ShaderFeatureCardsProps> = ({
  cards = SHADER_FEATURE_CARDS,
  title,
  subtitle,
  onCardClick,
}) => {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const getIcon = (name: ShaderFeatureCardItem['iconName']) => {
    switch (name) {
      case 'Star':
        return <Star className="w-6 h-6 text-white fill-white" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-white fill-white" />;
      case 'Wrench':
        return <Wrench className="w-6 h-6 text-white" strokeWidth={2.5} />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-white" strokeWidth={2.5} />;
      case 'CheckCircle':
        return (
          <div className="w-6 h-6 rounded-full bg-surface text-fg flex items-center justify-center font-black">
            <svg className="w-4 h-4 text-fg stroke-[3.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        );
      default:
        return <Star className="w-6 h-6 text-white fill-white" />;
    }
  };

  return (
    <section className="py-12 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6">
      {(title || subtitle) && (
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          {title && (
            <h2 className="text-3xl sm:text-4xl font-black text-fg tracking-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-sm sm:text-base text-fg-body ">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* 2x3 Responsive Grid Matching the Exact Screenshot */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {cards.map((card) => {
          const isHovered = hoveredCardId === card.id;

          return (
            <div
              key={card.id}
              onMouseEnter={() => setHoveredCardId(card.id)}
              onMouseLeave={() => setHoveredCardId(null)}
              onClick={() => onCardClick?.(card)}
              className="group relative overflow-hidden rounded-[28px] p-7 sm:p-8 flex flex-col justify-between transition-all duration-500 cursor-pointer select-none shadow-xl hover:shadow-2xl hover:-translate-y-1.5"
              style={{
                backgroundColor: card.themeGradient.baseBg,
                boxShadow: isHovered
                  ? `0 20px 40px -15px ${card.themeGradient.borderGlow}, 0 0 0 1px ${card.themeGradient.borderGlow}`
                  : '0 10px 30px -10px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)',
              }}
            >
              {/* Atmospheric Shader Wave Gradient Layers */}
              <div
                className="absolute inset-0 transition-opacity duration-700 pointer-events-none"
                style={{
                  backgroundImage: `${card.themeGradient.glow1}, ${card.themeGradient.glow2}`,
                  opacity: isHovered ? 1 : 0.82,
                }}
              />

              {/* Organic Liquid Noise / Waves Texture Overlay */}
              <div
                className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage: `radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)`,
                }}
              />

              {/* Smooth ambient light specular sheen */}
              <div
                className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-2xl opacity-40 transition-all duration-700 pointer-events-none group-hover:scale-150 group-hover:opacity-70"
                style={{ background: card.themeGradient.borderGlow }}
              />

              {/* Card Content (Relative z-10 for sharp text) */}
              <div className="relative z-10 space-y-4">
                {/* 1. Top Left Icon */}
                <div className="flex items-center justify-start">
                  <div className="p-1 transition-transform duration-300 group-hover:scale-110">
                    {getIcon(card.iconName)}
                  </div>
                </div>

                {/* 2. Bold Title */}
                <h3 className="text-xl sm:text-[22px] font-bold text-white tracking-tight leading-snug pt-2">
                  {card.title}
                </h3>

                {/* 3. Description Paragraph */}
                <p className="text-xs sm:text-[13.5px] font-normal text-slate-200/90 leading-relaxed max-w-[320px]">
                  {card.description}
                </p>
              </div>

              {/* 4. Footer Link ("Learn more >") */}
              <div className="relative z-10 pt-8 mt-auto">
                <a
                  href={card.linkHref || '#'}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-white transition-all group-hover:text-white"
                >
                  <span>{card.linkText || 'Learn more'}</span>
                  <ChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

