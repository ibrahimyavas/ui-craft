// Ported from MyUILibrary (HistoricMilestoneTimeline) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface TimelineMilestoneItem {
  year: number;
  title: string;
  description?: string;
}

export const DEFAULT_HISTORIC_MILESTONES: TimelineMilestoneItem[] = [
  {
    year: 1910,
    title: 'headset',
    description: 'Nathaniel Baldwin invented the first modern audio headphones in his kitchen.',
  },
  {
    year: 1920,
    title: 'jungle\ngym',
    description: 'Sebastian Hinton patented the jungle gym as a climbing play structure for children.',
  },
  {
    year: 1930,
    title: 'chocolate\nchip\ncookie',
    description: 'Ruth Graves Wakefield invented the chocolate chip cookie at the Toll House Inn.',
  },
  {
    year: 1940,
    title: 'jeep',
    description: 'The Willys MB 4x4, known as the Jeep, was developed for Allied reconnaissance.',
  },
  {
    year: 1950,
    title: 'leaf\nblower',
    description: 'The first outdoor portable leaf blower was engineered for agricultural grounds.',
  },
  {
    year: 1960,
    title: 'magnetic\nstripe\ncard',
    description: 'IBM engineer Forrest Parry invented the magnetic stripe identification card.',
  },
];

export interface HistoricMilestoneTimelineProps {
  milestones?: TimelineMilestoneItem[];
  defaultYear?: number;
  theme?: 'dark' | 'light';
  interactive?: boolean;
  showDetailCard?: boolean;
  onChange?: (milestone: TimelineMilestoneItem) => void;
  className?: string;
}

export const HistoricMilestoneTimeline: React.FC<HistoricMilestoneTimelineProps> = ({
  milestones = DEFAULT_HISTORIC_MILESTONES,
  defaultYear = 1930, // Exactly as in the user screenshot
  theme = 'dark',
  interactive = true,
  showDetailCard = true,
  onChange,
  className = '',
}) => {
  const [selectedYear, setSelectedYear] = useState(defaultYear);

  const selectedIndex = milestones.findIndex((m) => m.year === selectedYear);
  const activeIndex = selectedIndex !== -1 ? selectedIndex : 2;
  const currentMilestone = milestones[activeIndex];

  // Calculate percentage along the track for the active bar
  const progressPercent = milestones.length > 1
    ? (activeIndex / (milestones.length - 1)) * 100
    : 50;

  const handleSelect = (milestone: TimelineMilestoneItem) => {
    if (!interactive) return;
    setSelectedYear(milestone.year);
    onChange?.(milestone);
  };

  const isDark = theme === 'dark';

  return (
    <div
      className={`w-full max-w-3xl mx-auto flex flex-col items-center justify-center p-8 sm:p-14 ${
        isDark ? 'bg-black text-white' : 'bg-surface text-fg border border-line shadow-xs'
      } rounded-3xl select-none font-sans transition-colors ${className}`}
    >
      {/* 1. Main Timeline Canvas matching user screenshot */}
      <div className="w-full max-w-xl relative pt-24 pb-8 px-6">
        {/* Continuous Horizontal Track Bar */}
        <div className="relative w-full h-1.5 bg-inverse rounded-full">
          {/* Active Highlight Segment (Solid White up to the active milestone) */}
          <div
            className={`absolute top-0 left-0 h-full rounded-full transition-all duration-300 ease-out ${
              isDark ? 'bg-surface' : 'bg-inverse'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Milestone Nodes & Angled Labels */}
        <div className="absolute top-0 left-6 right-6 bottom-8 flex justify-between items-center pointer-events-none">
          {milestones.map((item, idx) => {
            const isCompletedOrActive = idx <= activeIndex;
            const isCurrent = idx === activeIndex;

            return (
              <div
                key={item.year}
                onClick={() => handleSelect(item)}
                className={`relative flex flex-col items-center pointer-events-auto cursor-pointer group transition-transform ${
                  interactive ? 'hover:scale-105' : ''
                }`}
                style={{ width: '40px' }}
              >
                {/* A. Angled Label Above Track (-45 degrees) */}
                <div
                  className="absolute bottom-6 flex flex-col items-start origin-bottom-left transform -rotate-45 transition-colors whitespace-pre leading-tight"
                  style={{ transformOrigin: '0 100%' }}
                >
                  <span
                    className={`text-[11px] sm:text-xs font-medium tracking-tight whitespace-nowrap transition-colors ${
                      isCompletedOrActive
                        ? isDark
                          ? 'text-zinc-200 group-hover:text-white font-semibold'
                          : 'text-fg group-hover:text-blue-600 font-semibold'
                        : isDark
                        ? 'text-fg-muted group-hover:text-fg-subtle'
                        : 'text-fg-subtle group-hover:text-fg-body'
                    }`}
                  >
                    {item.title}
                  </span>
                </div>

                {/* B. Milestone Circular Dot (Positioned right below or on the track) */}
                <div className="pt-3">
                  <div
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full transition-all duration-200 flex items-center justify-center ${
                      isCompletedOrActive
                        ? isDark
                          ? 'bg-surface shadow-[0_0_12px_rgba(255,255,255,0.4)]'
                          : 'bg-inverse shadow-sm'
                        : isDark
                        ? 'bg-inverse-hover hover:bg-fg-body'
                        : 'bg-line-strong hover:bg-fg-subtle'
                    } ${isCurrent ? 'ring-4 ring-surface/20 ' : ''}`}
                  />
                </div>

                {/* C. Year Label Below the Dot */}
                <span
                  className={`mt-2.5 text-[11px] sm:text-xs font-mono tracking-tight transition-colors ${
                    isCompletedOrActive
                      ? isDark
                        ? 'text-fg-subtle font-bold'
                        : 'text-fg font-bold'
                      : isDark
                      ? 'text-fg-muted'
                      : 'text-fg-subtle'
                  }`}
                >
                  {item.year}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Optional Interactive Context / Detail Card */}
      {showDetailCard && currentMilestone && (
        <div
          className={`mt-8 px-6 py-4 rounded-2xl border max-w-md w-full text-center transition-all duration-200 ${
            isDark
              ? 'bg-inverse/80 border-neutral-800 text-fg-subtle'
              : 'bg-surface-muted border-line text-fg-body'
          }`}
        >
          <div className="flex items-center justify-center gap-2 mb-1.5">
            <span className="font-mono text-xs font-bold text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-md">
              {currentMilestone.year}
            </span>
            <span
              className={`text-sm font-bold capitalize ${
                isDark ? 'text-white' : 'text-fg'
              }`}
            >
              {currentMilestone.title.replace('\n', ' ')}
            </span>
          </div>
          {currentMilestone.description && (
            <p className="text-xs text-fg-subtle leading-relaxed">
              {currentMilestone.description}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

