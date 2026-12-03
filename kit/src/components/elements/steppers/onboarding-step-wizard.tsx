// Ported from MyUILibrary (OnboardingStepWizard) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Check } from "@/lib/icons";

export interface WizardStep {
  id: number;
  title: string;
  description: string;
  formContent?: React.ReactNode;
}

export interface OnboardingStepWizardProps {
  steps?: WizardStep[];
  initialStep?: number;
  onStepChange?: (step: number) => void;
  onComplete?: () => void;
  className?: string;
}

export const DEFAULT_WIZARD_STEPS: WizardStep[] = [
  {
    id: 1,
    title: 'Account Setup',
    description: 'Set up your account credentials, email, and secure password to get started.',
  },
  {
    id: 2,
    title: 'Profile Information',
    description: 'Add your personal details including your name, phone number, and profile picture to help others identify you.',
  },
  {
    id: 3,
    title: 'Verification',
    description: 'Confirm your phone number and identity to complete your account setup.',
  },
];

export const OnboardingStepWizard: React.FC<OnboardingStepWizardProps> = ({
  steps = DEFAULT_WIZARD_STEPS,
  initialStep = 2,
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
    if (currentStep < steps.length) {
      const next = currentStep + 1;
      setCurrentStep(next);
      onStepChange?.(next);
    } else {
      onComplete?.();
    }
  };

  const activeStepData = steps.find((s) => s.id === currentStep) || steps[0];

  return (
    <div className={`w-full max-w-xl mx-auto bg-surface p-6 sm:p-8 rounded-3xl border border-line/80 shadow-xl ${className}`}>
      {/* 1. Horizontal Stepper Header */}
      <div className="flex items-center justify-between gap-2 mb-8">
        {steps.map((step, idx) => {
          const isCompleted = step.id < currentStep;
          const isCurrent = step.id === currentStep;
          const isLast = idx === steps.length - 1;

          return (
            <React.Fragment key={step.id}>
              <div
                onClick={() => {
                  setCurrentStep(step.id);
                  onStepChange?.(step.id);
                }}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                {/* Node circle */}
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200 ${
                    isCompleted
                      ? 'bg-blue-600 text-white'
                      : isCurrent
                      ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/30'
                      : 'border border-line-strong text-fg-subtle '
                  }`}
                >
                  {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : step.id}
                </div>

                {/* Step title */}
                <span
                  className={`text-xs font-sans transition-colors ${
                    isCompleted || isCurrent
                      ? 'font-bold text-fg '
                      : 'font-medium text-fg-subtle '
                  }`}
                >
                  {step.title}
                </span>
              </div>

              {/* Connecting line */}
              {!isLast && (
                <div
                  className={`flex-1 h-0.5 mx-2 transition-colors duration-200 ${
                    step.id < currentStep
                      ? 'bg-blue-600'
                      : 'bg-line '
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* 2. Step Content Card (Görseldeki gri açıklama kutusu) */}
      <div className="bg-surface-muted p-6 rounded-2xl border border-line/60 mb-8 min-h-[110px] flex items-center">
        <p className="text-xs sm:text-sm text-fg-body leading-relaxed font-sans">
          {activeStepData.description}
        </p>
      </div>

      {/* 3. Action Buttons: Previous (Outline) & Continue (Solid Blue) */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={currentStep === 1}
          onClick={handlePrev}
          className="px-5 py-2 rounded-xl text-xs font-semibold border border-line bg-surface text-fg disabled:opacity-40 disabled:cursor-not-allowed hover:bg-surface-muted transition-all cursor-pointer shadow-2xs"
        >
          Previous
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="px-6 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white transition-all cursor-pointer shadow-md shadow-blue-500/20 active:scale-95"
        >
          {currentStep === steps.length ? 'Finish' : 'Continue'}
        </button>
      </div>
    </div>
  );
};

