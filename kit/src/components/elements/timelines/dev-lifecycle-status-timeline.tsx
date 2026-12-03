// Ported from MyUILibrary (DevLifecycleStatusTimeline) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Check, X } from "@/lib/icons";

export type LifecycleStepStatus = 'success' | 'error' | 'in-progress' | 'pending';

export interface LifecycleStepItem {
  id: string;
  title: string;
  description: string;
  status: LifecycleStepStatus;
  customTitleColor?: string;
}

export interface DevLifecycleStatusTimelineProps {
  steps?: LifecycleStepItem[];
  showDotGrid?: boolean;
  interactive?: boolean;
  onStepClick?: (step: LifecycleStepItem) => void;
  className?: string;
}

export const DEFAULT_LIFECYCLE_STEPS: LifecycleStepItem[] = [
  {
    id: 'step-plan',
    title: 'Plan!',
    description:
      'Before diving into coding, it is crucial to plan your software project thoroughly. This involves defining the project scope, setting clear objectives, and identifying the target audience. Additionally, creating a timeline and allocating resources appropriately will contribute to a successful development process.',
    status: 'success',
  },
  {
    id: 'step-design',
    title: 'Design',
    description:
      'Designing your software involves creating a blueprint that outlines the structure, user interface, and functionality of your application. Consider user experience (UX) principles, wireframing, and prototyping to ensure an intuitive and visually appealing design.',
    status: 'error',
    customTitleColor: 'text-rose-600 dark:text-rose-400',
  },
  {
    id: 'step-code',
    title: 'Code',
    description:
      'The coding phase involves translating your design into actual code. Choose a programming language and framework that aligns with your project requirements. Follow best practices, such as modular and reusable code, to enhance maintainability and scalability. Regularly test your code to identify and fix any bugs or errors.',
    status: 'in-progress',
  },
  {
    id: 'step-test',
    title: 'Test',
    description:
      'Thorough testing is essential to ensure the quality and reliability of your software. Implement different testing methodologies, including unit testing, integration testing, and user acceptance testing. This helps identify and rectify any issues before deploying the software.',
    status: 'pending',
  },
  {
    id: 'step-deploy',
    title: 'Deploy',
    description:
      "Once your software has passed rigorous testing, it's time to deploy it. Consider the deployment environment, whether it's on-premises or in the cloud. Ensure proper documentation and provide clear instructions for installation and configuration.",
    status: 'pending',
  },
];

export const DevLifecycleStatusTimeline: React.FC<DevLifecycleStatusTimelineProps> = ({
  steps = DEFAULT_LIFECYCLE_STEPS,
  showDotGrid = true,
  interactive = true,
  onStepClick,
  className = '',
}) => {
  const [activeSteps] = useState<LifecycleStepItem[]>(steps);

  const handleStepSelect = (step: LifecycleStepItem) => {
    if (!interactive) return;
    onStepClick?.(step);
  };

  const renderStatusIcon = (status: LifecycleStepStatus) => {
    switch (status) {
      case 'success':
        return (
          <div className="w-4 h-4 rounded-full bg-fg flex items-center justify-center text-canvas shadow-xs ring-4 ring-surface ">
            <Check className="w-2.5 h-2.5 stroke-[3]" />
          </div>
        );
      case 'error':
        return (
          <div className="w-4 h-4 rounded-full bg-rose-600 flex items-center justify-center text-white shadow-xs ring-4 ring-surface ">
            <X className="w-2.5 h-2.5 stroke-[3]" />
          </div>
        );
      case 'in-progress':
        return (
          <div className="w-4 h-4 rounded-full border-[1.5px] border-fg bg-surface flex items-center justify-center ring-4 ring-surface ">
            <div className="w-1.5 h-1.5 rounded-full bg-fg " />
          </div>
        );
      case 'pending':
      default:
        return (
          <div className="w-4 h-4 rounded-full border-[1.5px] border-line-strong bg-surface ring-4 ring-surface " />
        );
    }
  };

  return (
    <div
      className={`w-full max-w-2xl mx-auto p-8 sm:p-12 rounded-3xl border border-line/80 bg-surface shadow-xl select-none font-sans relative ${className}`}
      style={
        showDotGrid
          ? {
              backgroundImage:
                'radial-gradient(circle, rgba(148, 163, 184, 0.3) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }
          : undefined
      }
    >
      <div className="relative space-y-8">
        {/* Continuous vertical line spanning behind the nodes */}
        <div className="absolute top-2.5 bottom-6 left-2 w-[1.5px] bg-fg -translate-x-1/2 z-0" />

        {activeSteps.map((step, _idx) => {

          return (
            <div
              key={step.id}
              onClick={() => handleStepSelect(step)}
              className={`relative flex items-start gap-4 group ${
                interactive ? 'cursor-pointer' : ''
              }`}
            >
              {/* Node Icon on top of the vertical line */}
              <div className="relative z-10 shrink-0 mt-0.5">
                {renderStatusIcon(step.status)}
              </div>

              {/* Step Content */}
              <div className="space-y-1.5 min-w-0 pr-2">
                <h4
                  className={`text-xs sm:text-sm font-bold tracking-tight ${
                    step.customTitleColor ||
                    'text-fg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors'
                  }`}
                >
                  {step.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-fg-body leading-relaxed font-sans">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

