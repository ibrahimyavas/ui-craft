// Ported from MyUILibrary (BraidSdkMultiplayerHero) onto kit tokens.
import * as React from "react";
import { ArrowRight } from "@/lib/icons";

export interface ActivityItem {
  id: string;
  initials: string;
  name: string;
  action: string;
  target?: string;
  time: string;
}

export interface BraidSdkMultiplayerHeroProps {
  badge?: string;
  headline?: string;
  description?: string;
  primaryCtaText?: string;
  secondaryCtaText?: string;
  freeTierText?: string;
  liveCount?: number;
  activities?: ActivityItem[];
  features?: string[];
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  className?: string;
}

export const DEFAULT_ACTIVITIES: ActivityItem[] = [
  {
    id: '1',
    initials: 'JT',
    name: 'Jo Tan',
    action: 'resolved 3 suggestions',
    time: '8m',
  },
  {
    id: '2',
    initials: 'MR',
    name: 'Marco Ruiz',
    action: 'commented on §4. Rollout',
    time: '2m',
  },
  {
    id: '3',
    initials: 'AK',
    name: 'Ana Kim',
    action: 'joined Pricing draft',
    time: 'now',
  },
];

export const DEFAULT_FEATURES: string[] = [
  'Comments',
  'Mentions',
  'Version history',
  'Offline-first',
  'Branching',
  'Webhooks',
  'Granular permissions',
  'Presence',
  'Live cursors',
];

export const BraidSdkMultiplayerHero: React.FC<BraidSdkMultiplayerHeroProps> = ({
  badge = 'BRAID SDK',
  headline = 'Multiplayer, minus the rewrite.',
  description = 'Drop Braid into your existing stack and ship presence, comments, and real-time sync in an afternoon. The state layer is already solved. You just render it.',
  primaryCtaText = 'Start building',
  secondaryCtaText = 'Read the docs',
  freeTierText = 'Free up to 1,000 monthly active users',
  liveCount = 3,
  activities = DEFAULT_ACTIVITIES,
  features = DEFAULT_FEATURES,
  onPrimaryClick,
  onSecondaryClick,
  className = '',
}) => {
  return (
    <section
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#090A0D] border border-surface/10 text-white overflow-hidden shadow-2xl select-none ${className}`}
    >
      {/* Top Main Grid */}
      <div className="p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Copy & Actions */}
        <div className="lg:col-span-7 flex flex-col text-left">
          {/* Top Badge */}
          <div className="text-[11px] font-mono uppercase tracking-widest text-fg-subtle font-semibold mb-6">
            {badge}
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-[1.15]">
            {headline}
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-fg-subtle leading-relaxed max-w-lg mb-8 font-normal">
            {description}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 mb-4 flex-wrap">
            <button
              type="button"
              onClick={onPrimaryClick}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface hover:bg-line active:scale-95 text-fg font-semibold text-xs transition-all shadow-md cursor-pointer"
            >
              <span>{primaryCtaText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onSecondaryClick}
              className="px-6 py-3 rounded-full bg-surface/[0.04] hover:bg-surface/[0.08] border border-surface/10 text-white font-medium text-xs transition-all cursor-pointer"
            >
              {secondaryCtaText}
            </button>
          </div>

          {/* Subtext */}
          <p className="text-[11px] text-fg-muted font-normal">
            {freeTierText}
          </p>
        </div>

        {/* Right Column: Real-time Presence / Activity Stack */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="space-y-2.5">
            {activities.map((act) => (
              <div
                key={act.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-surface/[0.03] border border-surface/5 hover:border-surface/15 transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-inverse border border-surface/10 flex items-center justify-center text-[10px] font-bold text-slate-200 font-mono">
                    {act.initials}
                  </div>
                  <div className="text-xs">
                    <span className="font-semibold text-white mr-1.5">
                      {act.name}
                    </span>
                    <span className="text-fg-subtle font-normal">
                      {act.action}
                    </span>
                  </div>
                </div>

                <span className="text-[10px] font-mono text-fg-muted shrink-0 ml-2">
                  {act.time}
                </span>
              </div>
            ))}
          </div>

          {/* Live Status Bar */}
          <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-surface/[0.02] border border-surface/5 text-xs">
            <span className="text-fg-subtle text-[11px]">Editing together</span>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-semibold text-white text-xs">
                {liveCount} people live
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Feature Pills Bar */}
      <div className="border-t border-surface/5 px-6 py-4 overflow-x-auto no-scrollbar flex items-center gap-2.5 bg-black/40">
        {features.map((feat, idx) => (
          <div
            key={idx}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface/[0.03] border border-surface/5 text-[11px] text-fg-subtle font-medium whitespace-nowrap hover:bg-surface/[0.06] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-fg-muted" />
            <span>{feat}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

