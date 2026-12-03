// Ported from MyUILibrary (ClinicMovingInStepFeature) onto kit tokens.
import * as React from "react";
import { Calendar, CheckSquare, Receipt } from "@/lib/icons";

export interface ClinicStepCard {
  stepNumber: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  highlighted?: boolean;
}

export interface ClinicMovingInStepFeatureProps {
  headline?: string;
  description?: string;
  cards?: ClinicStepCard[];
  className?: string;
}

export const ClinicMovingInStepFeature: React.FC<ClinicMovingInStepFeatureProps> = ({
  headline = 'The whole clinic, moving in step.',
  description = 'Meridian replaces the patchwork of schedulers, task lists, and billing tools with one system that carries the day from first visit to final payment.',
  cards = [
    {
      stepNumber: '01',
      icon: <Calendar className="w-5 h-5 text-fg-subtle" />,
      title: 'See every schedule in one place.',
      description: 'Rooms, providers, and equipment share a single live calendar, so double-bookings disappear before they happen.',
      highlighted: false,
    },
    {
      stepNumber: '02',
      icon: <CheckSquare className="w-5 h-5 text-fg-subtle" />,
      title: "Close the day's admin in minutes.",
      description: 'Intakes, notes, and follow-ups are drafted for you and routed to the right person for a one-tap sign-off.',
      highlighted: false,
    },
    {
      stepNumber: '03',
      icon: <Receipt className="w-5 h-5 text-fg" />,
      title: 'Collect on time, every time.',
      description: 'Claims go out the first time, and the billing engine quietly chases the rest in the background.',
      highlighted: true, // The bright white standout card from the screenshot!
    },
  ],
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

      {/* Header */}
      <div className="max-w-2xl mb-10">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
          {headline}
        </h2>
        <p className="mt-3.5 text-xs sm:text-sm text-fg-subtle font-normal leading-relaxed">
          {description}
        </p>
      </div>

      {/* 3 Step Cards Grid (with 3rd card as bright white highlight) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {cards.map((card, idx) => {
          if (card.highlighted) {
            return (
              <div
                key={idx}
                className="flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-surface text-fg shadow-2xl hover:scale-[1.02] transition-transform duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-bold text-fg-subtle">
                      {card.stepNumber}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-canvas-subtle flex items-center justify-center">
                      {card.icon}
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-fg tracking-tight leading-snug">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-fg-body leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          }

          return (
            <div
              key={idx}
              className="flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#111218] border border-surface/5 hover:border-surface/15 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs font-bold text-fg-muted">
                    {card.stepNumber}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-surface/5 border border-surface/10 flex items-center justify-center">
                    {card.icon}
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                  {card.title}
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-fg-subtle leading-relaxed font-normal">
                  {card.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

