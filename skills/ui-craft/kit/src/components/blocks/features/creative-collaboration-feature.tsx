// Ported from MyUILibrary (CreativeCollaborationFeature) onto kit tokens.
import * as React from "react";
import { MessageSquare, CalendarCheck, ShieldCheck, ArrowRight } from "@/lib/icons";

export interface CreativeFeatureCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  linkText: string;
  href?: string;
}

export interface CreativeCollaborationFeatureProps {
  headlineLine1?: string;
  headlineLine2?: string;
  headlineItalic?: string;
  headerDescription?: string;
  cards?: CreativeFeatureCard[];
  onCardClick?: (card: CreativeFeatureCard) => void;
  className?: string;
}

export const CreativeCollaborationFeature: React.FC<CreativeCollaborationFeatureProps> = ({
  headlineLine1 = "Because creative work",
  headlineLine2 = "shouldn't be this",
  headlineItalic = "complicated",
  headerDescription = "We've lived the creative chaos ourselves — so we built a simpler way to connect and collaborate.",
  cards = [
    {
      icon: <MessageSquare className="w-5 h-5 text-indigo-400" />,
      title: 'One place for everything',
      description: 'No more scattered DMs or endless links. Chat, plan, and manage every project in a single, uncluttered space.',
      linkText: 'Explore the workspace',
    },
    {
      icon: <CalendarCheck className="w-5 h-5 text-emerald-400" />,
      title: 'Fair, friction-free booking',
      description: 'Transparent pricing and instant rebooking — because getting paid, or paying, should never be a guessing game.',
      linkText: 'See how booking works',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-cyan-400" />,
      title: 'A community you can trust',
      description: 'Every member is verified, so you can focus on the work itself instead of wondering who is on the other side.',
      linkText: 'Meet the community',
    },
  ],
  onCardClick,
  className = '',
}) => {
  return (
    <section
      className={`relative w-full rounded-3xl bg-[#090A0E] border border-surface/10 text-white overflow-hidden p-6 sm:p-12 lg:p-16 shadow-2xl flex flex-col justify-center text-left select-none ${className}`}
    >
      {/* Top Left "NEW" Tag */}
      <div className="absolute top-4 left-4 z-20">
        <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 font-mono text-[10px] font-bold tracking-wider uppercase">
          NEW
        </span>
      </div>

      {/* Header Grid: Left Headline vs Right Subtitle */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end pb-10 border-b border-surface/10">
        <div className="md:col-span-8">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
            <span>{headlineLine1} </span>
            <span className="block">{headlineLine2} </span>
            <span className="font-serif italic font-normal text-slate-100">{headlineItalic}</span>
          </h2>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs sm:text-sm text-fg-subtle font-normal leading-relaxed">
            {headerDescription}
          </p>
        </div>
      </div>

      {/* 3 Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {cards.map((card, idx) => (
          <div
            key={idx}
            onClick={() => onCardClick?.(card)}
            className="flex flex-col justify-between p-6 rounded-2xl bg-[#111218] hover:bg-[#151720] border border-surface/5 hover:border-surface/20 transition-all cursor-pointer group shadow-lg"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-surface/5 border border-surface/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                {card.title}
              </h3>

              <p className="mt-2 text-xs sm:text-sm text-fg-subtle leading-relaxed font-normal">
                {card.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-surface/5 flex items-center gap-1.5 text-xs font-semibold text-fg-subtle group-hover:text-white transition-colors">
              <span>{card.linkText}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

