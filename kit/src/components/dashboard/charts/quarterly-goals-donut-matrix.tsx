// Ported from MyUILibrary (QuarterlyGoalsDonutMatrix) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface GoalGaugeItem {
  id: string;
  name: string;
  percent: number;
  actualText: string;
  targetText: string;
}

export interface QuarterlyGoalsDonutMatrixProps {
  cardTitle?: string;
  cardSubtitle?: string;
  blendedAttainmentText?: string;
  initialGoals?: GoalGaugeItem[];
  className?: string;
}

export const DEFAULT_QUARTERLY_GOALS: GoalGaugeItem[] = [
  {
    id: 'net-arr',
    name: 'Net new ARR',
    percent: 84,
    actualText: '$4.2M',
    targetText: '$5.0M',
  },
  {
    id: 'expansion',
    name: 'Expansion revenue',
    percent: 108,
    actualText: '$1.3M',
    targetText: '$1.2M',
  },
  {
    id: 'retention',
    name: 'Logo retention',
    percent: 98,
    actualText: '91%',
    targetText: '93%',
  },
];

export const QuarterlyGoalsDonutMatrix: React.FC<QuarterlyGoalsDonutMatrixProps> = ({
  cardTitle = 'Quarterly goals',
  cardSubtitle = 'Attainment against plan, 8 days left in Q1.',
  blendedAttainmentText = '96.7%',
  initialGoals = DEFAULT_QUARTERLY_GOALS,
  className = '',
}) => {
  const [selectedQuarter, setSelectedQuarter] = useState<'Q1' | 'Q2' | 'Q3' | 'Q4'>('Q1');

  // SVG Circular Gauge Calculations
  const radius = 58;
  const circumference = 2 * Math.PI * radius; // approx 364.4

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#0B0C10] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-8 ${className}`}
    >
      {/* ================= TOP HEADER & QUARTER SWITCHER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 text-left pb-4 border-b border-surface/5">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {cardTitle}
          </h3>
          <p className="text-xs text-fg-subtle">
            {cardSubtitle}
          </p>
        </div>

        {/* Q1 | Q2 | Q3 | Q4 Pill Selector */}
        <div className="flex items-center bg-[#12141C] p-1 rounded-xl border border-surface/5 self-start sm:self-auto">
          {(['Q1', 'Q2', 'Q3', 'Q4'] as const).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setSelectedQuarter(q)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                selectedQuarter === q
                  ? 'bg-[#1C1F2B] text-white font-bold shadow-xs'
                  : 'text-fg-subtle hover:text-white'
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* ================= 3 RADIAL CIRCULAR GAUGES ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center py-2">
        {initialGoals.map((goal) => {
          // Clamp stroke dash for visual display
          const displayPercent = Math.min(goal.percent, 100);
          const strokeDashoffset = circumference - (displayPercent / 100) * circumference;

          return (
            <div key={goal.id} className="flex flex-col items-center text-center space-y-4">
              {/* Circular Gauge Ring */}
              <div className="w-40 h-40 relative flex items-center justify-center">
                <svg
                  className="w-full h-full transform -rotate-90"
                  viewBox="0 0 140 140"
                >
                  {/* Background Track */}
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.05)"
                    strokeWidth="8"
                  />

                  {/* Filled Arc */}
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-700 ease-out"
                  />
                </svg>

                {/* Inner Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-extrabold text-white font-mono tracking-tight">
                    {goal.percent}%
                  </span>
                  <span className="text-[11px] text-fg-subtle font-medium">
                    of target
                  </span>
                </div>
              </div>

              {/* Goal Title & Fraction */}
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white tracking-tight">
                  {goal.name}
                </h4>
                <p className="text-xs font-mono text-fg-subtle">
                  {goal.actualText} of {goal.targetText}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= BOTTOM FOOTER ROW ================= */}
      <div className="flex items-center justify-between pt-4 border-t border-surface/5 text-xs">
        <span className="text-fg-subtle font-medium">
          Blended attainment
        </span>
        <span className="font-mono font-bold text-white text-sm sm:text-base">
          {blendedAttainmentText}
        </span>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const QuarterlyKpiRingMatrix = QuarterlyGoalsDonutMatrix;
export const OkrRadialProgressMatrix = QuarterlyGoalsDonutMatrix;
export const TargetAttainmentDonutGrid = QuarterlyGoalsDonutMatrix;

