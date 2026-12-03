// Ported from MyUILibrary (VerticalOrderTimelineStepper) onto kit tokens.
import * as React from "react";
import { Check } from "@/lib/icons";

export interface OrderTimelineStep {
  id?: string | number;
  title: string;
  timestamp?: string;
  status?: 'completed' | 'current' | 'pending' | 'cancelled';
  description?: string;
}

export interface VerticalOrderTimelineStepperProps {
  steps?: OrderTimelineStep[];
  currentStepIndex?: number; // 0-indexed: steps up to this index are completed/current
  showCardWrapper?: boolean;
  onStepClick?: (step: OrderTimelineStep, index: number) => void;
  className?: string;
}

export const DEFAULT_ORDER_STEPS: OrderTimelineStep[] = [
  {
    id: 'step-1',
    title: 'Order Placed',
    timestamp: '2024-03-20 14:23',
    status: 'completed',
  },
  {
    id: 'step-2',
    title: 'Order Confirmed',
    timestamp: '2024-03-20 14:30',
    status: 'completed',
  },
  {
    id: 'step-3',
    title: 'Order Shipped',
    timestamp: '2024-03-21 09:45',
    status: 'completed',
  },
  {
    id: 'step-4',
    title: 'Out for Delivery',
    timestamp: '2024-03-22 08:15',
    status: 'current',
  },
  {
    id: 'step-5',
    title: 'Delivered',
    timestamp: 'Pending',
    status: 'pending',
  },
];

export const VerticalOrderTimelineStepper: React.FC<VerticalOrderTimelineStepperProps> = ({
  steps = DEFAULT_ORDER_STEPS,
  currentStepIndex = 3,
  showCardWrapper = false,
  onStepClick,
  className = '',
}) => {
  return (
    <div
      className={`w-full max-w-sm select-none ${
        showCardWrapper
          ? 'bg-surface p-6 sm:p-8 rounded-3xl border border-line/80 shadow-xl'
          : ''
      } ${className}`}
    >
      <div className="relative flex flex-col space-y-7">
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1;
          const isCompleted = idx < currentStepIndex || step.status === 'completed';
          const isCurrent = idx === currentStepIndex || step.status === 'current';

          return (
            <div
              key={step.id || idx}
              onClick={() => onStepClick?.(step, idx)}
              className="relative flex items-start gap-4 group cursor-pointer"
            >
              {/* Vertical Connector Line */}
              {!isLast && (
                <div
                  className={`absolute left-2.5 top-6 bottom-[-28px] w-0.5 transition-colors ${
                    isCompleted
                      ? 'bg-inverse-hover '
                      : 'bg-line-strong '
                  }`}
                />
              )}

              {/* Node Icon Circle */}
              <div className="relative z-10 flex items-center justify-center shrink-0 mt-0.5">
                {isCompleted ? (
                  // Completed Circle: Dark border with small checkmark
                  <div className="w-5 h-5 rounded-full bg-surface border-2 border-fg flex items-center justify-center text-fg shadow-2xs group-hover:scale-110 transition-transform">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                ) : (
                  // Pending / Current Empty Circle Ring
                  <div
                    className={`w-5 h-5 rounded-full bg-surface border-2 transition-all flex items-center justify-center ${
                      isCurrent
                        ? 'border-fg-subtle ring-2 ring-line '
                        : 'border-line-strong '
                    } group-hover:scale-110`}
                  >
                    {isCurrent && (
                      <span className="w-1.5 h-1.5 rounded-full bg-fg-muted " />
                    )}
                  </div>
                )}
              </div>

              {/* Step Details (Title & Timestamp) */}
              <div className="flex flex-col space-y-0.5">
                <span
                  className={`text-xs font-sans transition-colors ${
                    isCompleted || isCurrent
                      ? 'font-bold text-fg '
                      : 'font-medium text-fg-muted '
                  }`}
                >
                  {step.title}
                </span>

                {step.timestamp && (
                  <span className="text-[11px] font-sans text-fg-subtle font-normal">
                    {step.timestamp}
                  </span>
                )}

                {step.description && (
                  <p className="text-[11px] text-fg-muted mt-1">
                    {step.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

