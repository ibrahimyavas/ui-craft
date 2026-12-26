// Ported from MyUILibrary (MinimalStepProgressBar) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface MinimalStepProgressBarProps {
  totalSteps?: number;
  initialStep?: number;
  stepPrefix?: string;
  stepSeparator?: string;
  prevButtonText?: string;
  nextButtonText?: string;
  finishButtonText?: string;
  colorTheme?: 'blue' | 'emerald' | 'purple' | 'amber' | 'rose' | 'black';
  stepTitles?: string[];
  showStepLabel?: boolean;
  showStepTitles?: boolean;
  showButtons?: boolean;
  interactive?: boolean;
  onStepChange?: (step: number) => void;
  onComplete?: () => void;
  className?: string;
}

export const MinimalStepProgressBar: React.FC<MinimalStepProgressBarProps> = ({
  totalSteps = 4,
  initialStep = 1,
  stepPrefix = 'Step',
  stepSeparator = 'of',
  prevButtonText = 'Prev step',
  nextButtonText = 'Next step',
  finishButtonText = 'Finish',
  colorTheme = 'blue',
  stepTitles,
  showStepLabel = true,
  showStepTitles = false,
  showButtons = true,
  interactive = true,
  onStepChange,
  onComplete,
  className = '',
}) => {
  const [currentStep, setCurrentStep] = useState<number>(
    Math.min(Math.max(initialStep, 1), totalSteps)
  );

  const percentage = (currentStep / totalSteps) * 100;

  const handlePrev = () => {
    if (currentStep > 1) {
      const next = currentStep - 1;
      setCurrentStep(next);
      onStepChange?.(next);
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      const next = currentStep + 1;
      setCurrentStep(next);
      onStepChange?.(next);
    } else if (currentStep === totalSteps) {
      onComplete?.();
    }
  };

  const handleBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const targetStep = Math.max(1, Math.min(totalSteps, Math.ceil(ratio * totalSteps)));
    setCurrentStep(targetStep);
    onStepChange?.(targetStep);
  };

  const themeColors = {
    blue: 'bg-blue-600 dark:bg-blue-500',
    emerald: 'bg-emerald-600 dark:bg-emerald-500',
    purple: 'bg-purple-600 dark:bg-purple-500',
    amber: 'bg-amber-500 dark:bg-amber-400',
    rose: 'bg-rose-600 dark:bg-rose-500',
    black: 'bg-fg ',
  };

  const activeColor = themeColors[colorTheme] || themeColors.blue;

  return (
    <div className={`w-full max-w-xl mx-auto flex flex-col items-center select-none py-6 ${className}`}>
      {/* ========================================================================= */}
      {/* 1. HORIZONTAL PROGRESS BAR TRACK (Görseldeki İnce Çubuk) */}
      {/* ========================================================================= */}
      <div
        onClick={handleBarClick}
        className={`relative w-full h-1.5 bg-line rounded-full overflow-hidden transition-all ${
          interactive ? 'cursor-pointer' : ''
        }`}
      >
        <div
          className={`h-full ${activeColor} rounded-full transition-all duration-300 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* ========================================================================= */}
      {/* 2. STEP INDICATOR LABEL: "Step 1 of 4" (Görseldeki Metin) */}
      {/* ========================================================================= */}
      {showStepLabel && (
        <div className="mt-4 text-center">
          <span className="text-xs sm:text-sm font-medium text-fg tracking-tight">
            {stepPrefix} {currentStep} {stepSeparator} {totalSteps}
          </span>
          {showStepTitles && stepTitles && stepTitles[currentStep - 1] && (
            <span className="text-xs text-fg-subtle block mt-0.5 font-normal">
              {stepTitles[currentStep - 1]}
            </span>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. NAVIGATION BUTTONS: "Prev step" & "Next step" (Görseldeki Butonlar) */}
      {/* ========================================================================= */}
      {showButtons && (
        <div className="mt-6 flex items-center gap-3">
          {/* Prev step Button */}
          <button
            type="button"
            disabled={currentStep === 1}
            onClick={handlePrev}
            className="px-5 py-2 rounded-xl text-xs font-semibold border border-line bg-surface text-fg-subtle disabled:opacity-50 disabled:cursor-not-allowed hover:enabled:border-line-strong hover:enabled:text-fg transition-all shadow-2xs active:scale-95 cursor-pointer"
          >
            {prevButtonText}
          </button>

          {/* Next step Button */}
          <button
            type="button"
            onClick={handleNext}
            className="px-5 py-2 rounded-xl text-xs font-bold border border-line bg-surface text-fg hover:border-line-strong hover:bg-surface-muted transition-all shadow-xs active:scale-95 cursor-pointer"
          >
            {currentStep === totalSteps ? finishButtonText : nextButtonText}
          </button>
        </div>
      )}
    </div>
  );
};

