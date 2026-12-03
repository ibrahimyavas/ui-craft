// Ported from MyUILibrary (SegmentedHorizontalStepper) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface StepSegment {
  id?: string | number;
  label: string;
  sublabel?: string;
}

export interface SegmentedHorizontalStepperProps {
  steps?: StepSegment[] | string[];
  currentStep?: number;
  colorTheme?: 'blue' | 'emerald' | 'purple' | 'amber' | 'rose' | 'black';
  interactive?: boolean;
  onStepChange?: (stepIndex: number) => void;
  className?: string;
}

export const DEFAULT_SEGMENTED_STEPS: StepSegment[] = [
  { label: 'Step One' },
  { label: 'Step Two' },
  { label: 'Step Three' },
  { label: 'Step Four' },
];

export const SegmentedHorizontalStepper: React.FC<SegmentedHorizontalStepperProps> = ({
  steps = DEFAULT_SEGMENTED_STEPS,
  currentStep = 2,
  colorTheme = 'blue',
  interactive = true,
  onStepChange,
  className = '',
}) => {
  const [activeStep, setActiveStep] = useState<number>(currentStep);

  const normalizedSteps: StepSegment[] = steps.map((s, _idx) =>
    typeof s === 'string' ? { label: s } : s
  );

  const handleSelect = (idx: number) => {
    if (!interactive) return;
    setActiveStep(idx + 1);
    onStepChange?.(idx + 1);
  };

  const themeClasses = {
    blue: {
      activeLine: 'bg-blue-600 dark:bg-blue-500',
      activeText: 'text-blue-600 dark:text-blue-400 font-semibold',
    },
    emerald: {
      activeLine: 'bg-emerald-600 dark:bg-emerald-500',
      activeText: 'text-emerald-600 dark:text-emerald-400 font-semibold',
    },
    purple: {
      activeLine: 'bg-purple-600 dark:bg-purple-500',
      activeText: 'text-purple-600 dark:text-purple-400 font-semibold',
    },
    amber: {
      activeLine: 'bg-amber-500 dark:bg-amber-400',
      activeText: 'text-amber-600 dark:text-amber-400 font-semibold',
    },
    rose: {
      activeLine: 'bg-rose-600 dark:bg-rose-500',
      activeText: 'text-rose-600 dark:text-rose-400 font-semibold',
    },
    black: {
      activeLine: 'bg-fg ',
      activeText: 'text-fg font-bold',
    },
  };

  const currentTheme = themeClasses[colorTheme] || themeClasses.blue;

  return (
    <div className={`w-full max-w-2xl mx-auto select-none py-6 ${className}`}>
      {/* 4 Segmented Horizontal Step Bars */}
      <div className="grid grid-cols-4 gap-3">
        {normalizedSteps.map((step, idx) => {
          const isCompletedOrActive = idx + 1 <= activeStep;

          return (
            <div
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`flex flex-col space-y-2.5 ${
                interactive ? 'cursor-pointer group' : ''
              }`}
            >
              {/* Segment Line */}
              <div
                className={`h-1 rounded-full transition-all duration-300 ${
                  isCompletedOrActive
                    ? currentTheme.activeLine
                    : 'bg-line group-hover:bg-line-strong '
                }`}
              />

              {/* Step Label */}
              <div className="text-left">
                <span
                  className={`text-xs font-sans transition-colors block ${
                    isCompletedOrActive
                      ? currentTheme.activeText
                      : 'text-fg-muted font-normal'
                  }`}
                >
                  {step.label}
                </span>
                {step.sublabel && (
                  <span className="text-[10px] text-fg-subtle block mt-0.5">
                    {step.sublabel}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

