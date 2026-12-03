// Ported from MyUILibrary (VerticalNumberCheckStepper) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Check } from "@/lib/icons";

export interface VerticalStepItem {
  id?: string | number;
  title: string;
  description?: string;
}

export interface VerticalNumberCheckStepperProps {
  steps?: VerticalStepItem[];
  currentStep?: number; // 1-indexed (e.g. 2 means Step 1 is completed with check, Step 2 is active with number '2')
  colorTheme?: 'blue' | 'emerald' | 'purple' | 'amber' | 'rose' | 'black';
  interactive?: boolean;
  onStepChange?: (stepNumber: number) => void;
  className?: string;
}

export const DEFAULT_VERTICAL_STEPS: VerticalStepItem[] = [
  { title: 'Step One', description: 'Desc for step one' },
  { title: 'Step Two', description: 'Desc for step two' },
  { title: 'Step Three', description: 'Desc for step three' },
  { title: 'Step Four', description: 'Desc for step four' },
];

export const VerticalNumberCheckStepper: React.FC<VerticalNumberCheckStepperProps> = ({
  steps = DEFAULT_VERTICAL_STEPS,
  currentStep: initialStep = 2,
  colorTheme = 'blue',
  interactive = true,
  onStepChange,
  className = '',
}) => {
  const [activeStep, setActiveStep] = useState<number>(initialStep);

  const handleStepClick = (stepIndex: number) => {
    if (!interactive) return;
    const stepNum = stepIndex + 1;
    setActiveStep(stepNum);
    onStepChange?.(stepNum);
  };

  const themeClasses = {
    blue: {
      activeCircle: 'bg-blue-600 text-white shadow-xs shadow-blue-500/30',
      activeLine: 'bg-blue-600',
    },
    emerald: {
      activeCircle: 'bg-emerald-600 text-white shadow-xs shadow-emerald-500/30',
      activeLine: 'bg-emerald-600',
    },
    purple: {
      activeCircle: 'bg-purple-600 text-white shadow-xs shadow-purple-500/30',
      activeLine: 'bg-purple-600',
    },
    amber: {
      activeCircle: 'bg-amber-500 text-white shadow-xs shadow-amber-500/30',
      activeLine: 'bg-amber-500',
    },
    rose: {
      activeCircle: 'bg-rose-600 text-white shadow-xs shadow-rose-500/30',
      activeLine: 'bg-rose-600',
    },
    black: {
      activeCircle: 'bg-fg text-canvas shadow-xs',
      activeLine: 'bg-fg ',
    },
  };

  const theme = themeClasses[colorTheme] || themeClasses.blue;

  return (
    <div className={`w-full max-w-xs select-none py-4 ${className}`}>
      <div className="relative flex flex-col space-y-6">
        {steps.map((step, idx) => {
          const stepNumber = idx + 1;
          const isCompleted = stepNumber < activeStep;
          const isCurrent = stepNumber === activeStep;
          const isLast = idx === steps.length - 1;

          return (
            <div
              key={step.id || idx}
              onClick={() => handleStepClick(idx)}
              className={`relative flex items-start gap-3.5 group ${
                interactive ? 'cursor-pointer' : ''
              }`}
            >
              {/* Vertical Connecting Line */}
              {!isLast && (
                <div
                  className={`absolute left-3.5 top-7 bottom-[-24px] w-0.5 transition-colors duration-300 ${
                    stepNumber < activeStep
                      ? theme.activeLine
                      : 'bg-line '
                  }`}
                />
              )}

              {/* Node Circle (Mavi Onay Tiki veya Rakam) */}
              <div className="relative z-10 flex items-center justify-center shrink-0">
                {isCompleted ? (
                  // Completed: Solid Theme Circle with Checkmark
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${theme.activeCircle} group-hover:scale-110`}
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                ) : isCurrent ? (
                  // Current / Active: Solid Theme Circle with Step Number
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-sans text-xs font-bold transition-all duration-200 ${theme.activeCircle} group-hover:scale-110`}
                  >
                    {stepNumber}
                  </div>
                ) : (
                  // Pending: Light Gray Circle with Gray Step Number
                  <div className="w-7 h-7 rounded-full bg-canvas-subtle border border-line/60 flex items-center justify-center font-sans text-xs font-bold text-fg-subtle transition-all duration-200 group-hover:bg-line group-hover:scale-105">
                    {stepNumber}
                  </div>
                )}
              </div>

              {/* Step Title & Description */}
              <div className="flex flex-col space-y-0.5 pt-0.5 text-left">
                <span
                  className={`font-sans text-xs transition-colors ${
                    isCompleted || isCurrent
                      ? 'font-bold text-fg '
                      : 'font-semibold text-fg '
                  }`}
                >
                  {step.title}
                </span>

                {step.description && (
                  <span className="font-sans text-[11px] text-fg-subtle leading-tight">
                    {step.description}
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
