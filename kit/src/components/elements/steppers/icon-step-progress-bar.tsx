// Ported from MyUILibrary (IconStepProgressBar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  Check,
  Cog,
  ArrowLeftRight,
  CheckCircle2 } from "@/lib/icons";
import { Badge } from "@/components/ui/badge";

export interface StepItem {
  id: number;
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

export interface IconStepProgressBarProps {
  title?: string;
  currentStep?: number;
  steps?: StepItem[];
  prevButtonText?: string;
  nextButtonText?: string;
  showControls?: boolean;
  showLabels?: boolean;
  showSummary?: boolean;
  onChangeStep?: (stepId: number) => void;
  className?: string;
}

export const DEFAULT_STEPS: StepItem[] = [
  {
    id: 1,
    label: 'Hesap Oluşturuldu',
    description: 'Profil bilgileri tamamlandı',
    icon: <Check className="w-3.5 h-3.5 stroke-[2.5]" />,
  },
  {
    id: 2,
    label: 'Sistem Yapılandırması',
    description: 'Ayarlar ve entegrasyonlar',
    icon: <Cog className="w-3.5 h-3.5 animate-spin-slow" />,
  },
  {
    id: 3,
    label: 'Veri Transferi & Senkron',
    description: 'API ve veri alışverişi',
    icon: <ArrowLeftRight className="w-3.5 h-3.5" />,
  },
  {
    id: 4,
    label: 'Son Doğrulama',
    description: 'Onay ve yayına alma',
    icon: <CheckCircle2 className="w-3.5 h-3.5" />,
  },
];

export const IconStepProgressBar: React.FC<IconStepProgressBarProps> = ({
  title = 'Adım İlerleme Çubuğu (Icon Step Stepper)',
  currentStep = 2,
  steps = DEFAULT_STEPS,
  prevButtonText = 'Geri',
  nextButtonText = 'İleri',
  showControls = true,
  showLabels = true,
  showSummary = true,
  onChangeStep,
  className = '',
}) => {
  const [activeStep, setActiveStep] = useState<number>(currentStep);

  const handleStepClick = (stepId: number) => {
    setActiveStep(stepId);
    onChangeStep?.(stepId);
  };

  return (
    <div
      className={`w-full max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl bg-surface border border-line/90 shadow-sm select-none ${className}`}
    >
      <div className="space-y-6">
        {/* Top Header & Controller */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-fg uppercase tracking-wider">
              {title}
            </span>
            <Badge tone="accent" size="sm" casing="normal">
              Adım {activeStep} / {steps.length}
            </Badge>
          </div>

          {/* Quick Prev / Next Buttons */}
          {showControls && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={activeStep <= 1}
                onClick={() => handleStepClick(Math.max(1, activeStep - 1))}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-canvas-subtle hover:bg-line text-fg disabled:opacity-40 transition-colors cursor-pointer"
              >
                {prevButtonText}
              </button>
              <button
                type="button"
                disabled={activeStep >= steps.length}
                onClick={() => handleStepClick(Math.min(steps.length, activeStep + 1))}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-40 transition-colors cursor-pointer"
              >
                {nextButtonText}
              </button>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* THE EXACT VISUAL ICON STEPPER FROM USER SCREENSHOT */}
        {/* ========================================================================= */}
        <div className="relative py-4 px-2 sm:px-6">
          <div className="flex items-center justify-between relative">
            {steps.map((step, idx) => {
              const isCompleted = activeStep > step.id;
              const isCurrent = activeStep === step.id;
              const isLast = idx === steps.length - 1;

              return (
                <React.Fragment key={step.id}>
                  {/* Step Icon Node (Görseldeki Yuvarlak İkon Düğümleri) */}
                  <div className="relative flex flex-col items-center group">
                    <button
                      type="button"
                      onClick={() => handleStepClick(step.id)}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 z-10 cursor-pointer shadow-sm ${
                        isCompleted
                          ? 'bg-[#1A62FF] text-white shadow-blue-500/25 hover:scale-110'
                          : isCurrent
                          ? 'bg-[#1A62FF] text-white shadow-lg shadow-blue-500/40 ring-4 ring-blue-500/20 hover:scale-110'
                          : 'bg-canvas-subtle text-fg-subtle border border-line/80 hover:bg-line hover:text-fg-body '
                      }`}
                    >
                      {step.icon || (
                        isCompleted ? (
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        ) : isCurrent ? (
                          <Cog className="w-4 h-4 animate-spin-slow" />
                        ) : (
                          <span className="text-xs font-bold font-mono">{step.id}</span>
                        )
                      )}
                    </button>

                    {/* Step Label (Aşağıdaki Başlık Metni) */}
                    {showLabels && (
                      <div className="absolute -bottom-8 text-center w-28 -translate-x-0 pointer-events-none">
                        <span
                          className={`text-[11px] font-semibold leading-tight block truncate ${
                            isCurrent
                              ? 'text-blue-600 dark:text-blue-400 font-bold'
                              : isCompleted
                              ? 'text-fg '
                              : 'text-fg-subtle '
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Connector Line (Görseldeki Düğümler Arası Çizgi) */}
                  {!isLast && (
                    <div className="flex-1 mx-2 sm:mx-3 h-0.5 rounded-full overflow-hidden bg-line relative">
                      <div
                        className={`h-full transition-all duration-500 ${
                          activeStep > step.id
                            ? 'bg-[#1A62FF] w-full'
                            : 'bg-transparent w-0'
                        }`}
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Active Step Details Card */}
        {showSummary && (
          <div className="mt-8 pt-4 border-t border-line flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-fg ">
                Aktif Aşama: {steps[activeStep - 1]?.label}
              </span>
              <span className="text-fg-subtle">•</span>
              <span className="text-fg-muted ">
                {steps[activeStep - 1]?.description}
              </span>
            </div>
            <span className="text-[11px] font-mono text-fg-subtle">
              %{Math.round(((activeStep - 1) / (steps.length - 1)) * 100)} Tamamlandı
            </span>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

