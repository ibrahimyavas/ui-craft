// Ported from MyUILibrary (VerticalPillStepNavigator) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface VerticalPillStepNavigatorProps {
  totalSteps?: number;
  initialStep?: number;
  prevLabel?: string;
  nextLabel?: string;
  colorTheme?: 'blue' | 'emerald' | 'purple' | 'amber' | 'rose' | 'black';
  onStepChange?: (step: number) => void;
  onComplete?: () => void;
  className?: string;
}

export const VerticalPillStepNavigator: React.FC<VerticalPillStepNavigatorProps> = ({
  totalSteps = 4,
  initialStep = 1,
  prevLabel = 'Prev step',
  nextLabel = 'Next step',
  colorTheme = 'blue',
  onStepChange,
  onComplete,
  className = '',
}) => {
  const [currentStep, setCurrentStep] = useState<number>(initialStep);

  const handlePrev = () => {
    if (currentStep > 1) {
      const prev = currentStep - 1;
      setCurrentStep(prev);
      onStepChange?.(prev);
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      const next = currentStep + 1;
      setCurrentStep(next);
      onStepChange?.(next);
    } else {
      onComplete?.();
    }
  };

  const themeColors = {
    blue: 'bg-blue-600 text-white shadow-md shadow-blue-500/30',
    emerald: 'bg-emerald-600 text-white shadow-md shadow-emerald-500/30',
    purple: 'bg-purple-600 text-white shadow-md shadow-purple-500/30',
    amber: 'bg-amber-500 text-white shadow-md shadow-amber-500/30',
    rose: 'bg-rose-600 text-white shadow-md shadow-rose-500/30',
    black: 'bg-fg text-canvas shadow-md',
  };

  const activeThemeClass = themeColors[colorTheme] || themeColors.blue;

  return (
    <div className={`w-full max-w-xs mx-auto flex flex-col items-center select-none py-8 ${className}`}>
      {/* 1. Vertical Stepper Circles (Görseldeki 1, 2, 3, 4 Dikey Daireler) */}
      <div className="flex flex-col items-center">
        {Array.from({ length: totalSteps }, (_, i) => i + 1).map((stepNum, idx) => {
          const isActive = stepNum === currentStep;
          const isCompleted = stepNum < currentStep;
          const isLast = idx === totalSteps - 1;

          return (
            <React.Fragment key={stepNum}>
              {/* Step Circle Node */}
              <button
                type="button"
                onClick={() => {
                  setCurrentStep(stepNum);
                  onStepChange?.(stepNum);
                }}
                className={`w-8 h-8 rounded-full flex items-center justify-center font-sans text-xs font-bold transition-all duration-200 cursor-pointer ${
                  isActive || isCompleted
                    ? activeThemeClass
                    : 'bg-canvas-subtle border border-line/80 text-fg-muted hover:bg-line'
                }`}
              >
                {stepNum}
              </button>

              {/* Vertical Connector Line */}
              {!isLast && (
                <div
                  className={`w-0.5 h-6 my-0.5 transition-colors duration-200 ${
                    isCompleted
                      ? 'bg-blue-600 dark:bg-blue-500'
                      : 'bg-line '
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* 2. Navigation Buttons (Prev step & Next step) */}
      <div className="mt-8 flex items-center gap-3">
        <button
          type="button"
          disabled={currentStep === 1}
          onClick={handlePrev}
          className="px-5 py-2 rounded-xl text-xs font-semibold border border-line bg-surface text-fg-subtle disabled:opacity-40 disabled:cursor-not-allowed hover:enabled:text-fg transition-all shadow-2xs cursor-pointer"
        >
          {prevLabel}
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="px-5 py-2 rounded-xl text-xs font-bold border border-line bg-surface text-fg hover:bg-surface-muted transition-all shadow-xs cursor-pointer active:scale-95"
        >
          {currentStep === totalSteps ? 'Finish' : nextLabel}
        </button>
      </div>
    </div>
  );
};

