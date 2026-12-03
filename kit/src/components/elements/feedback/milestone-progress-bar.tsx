// Ported from MyUILibrary (MilestoneProgressBar) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import {
  Check,
  Clock,
  ArrowUpRight } from "@/lib/icons";
import { Modal } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface MilestoneStep {
  id: string;
  title: string;
  description: string;
  date: string;
  status: 'completed' | 'in-progress' | 'upcoming';
  progressPercentage?: number;
}

export const DEFAULT_MILESTONES: MilestoneStep[] = [
  {
    id: '1',
    title: 'Project Started',
    description: 'Initial project setup and planning phase',
    date: 'Jan 15, 2024, 09:00 AM',
    status: 'completed',
    progressPercentage: 100,
  },
  {
    id: '2',
    title: 'Development Phase',
    description: 'Core features implementation in progress',
    date: 'Feb 1, 2024, 10:30 AM',
    status: 'in-progress',
    progressPercentage: 65,
  },
  {
    id: '3',
    title: 'Testing & QA',
    description: 'Quality assurance and testing phase',
    date: 'Feb 15, 2024, 02:00 PM',
    status: 'upcoming',
    progressPercentage: 0,
  },
  {
    id: '4',
    title: 'Launch',
    description: 'Production deployment and launch',
    date: 'Mar 1, 2024, 04:00 PM',
    status: 'upcoming',
    progressPercentage: 0,
  },
];

export interface MilestoneProgressBarProps {
  title?: string;
  subtitle?: string;
  initialMilestones?: MilestoneStep[];
  onStepChange?: (milestones: MilestoneStep[]) => void;
  className?: string;
}

export const MilestoneProgressBar: React.FC<MilestoneProgressBarProps> = ({
  title = 'Q1 Ürün Geliştirme Süreci',
  subtitle = 'Aktif Aşama: Geliştirme & Entegrasyon Fazı',
  initialMilestones = DEFAULT_MILESTONES,
  onStepChange,
  className = '',
}) => {
  const [milestones, setMilestones] = useState<MilestoneStep[]>(initialMilestones);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [, setActiveSelectedStep] = useState<string | null>(null);

  // Calculate overall percentage
  const completedCount = milestones.filter((m) => m.status === 'completed').length;
  const inProgressCount = milestones.filter((m) => m.status === 'in-progress').length;
  const totalCount = milestones.length;
  const overallPercentage = Math.round(
    ((completedCount + inProgressCount * 0.5) / totalCount) * 100
  );

  const toggleStepStatus = (id: string) => {
    const updated = milestones.map((m) => {
      if (m.id === id) {
        const nextStatus: 'completed' | 'in-progress' | 'upcoming' =
          m.status === 'completed'
            ? 'upcoming'
            : m.status === 'upcoming'
            ? 'in-progress'
            : 'completed';
        return { ...m, status: nextStatus };
      }
      return m;
    });
    setMilestones(updated);
    onStepChange?.(updated);
  };

  return (
    <div
      className={`w-full max-w-xl bg-surface border border-line/90 rounded-3xl p-5 sm:p-6 shadow-sm select-none space-y-4 ${className}`}
    >
      {/* 1. HEADER ROW: Title, % Pill, View Details Button */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            <h3 className="text-sm font-bold text-fg ">{title}</h3>
          </div>
          <p className="text-xs text-fg-muted mt-0.5">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
            %{overallPercentage}
          </span>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-fg hover:bg-fg/85 text-canvas text-xs font-bold transition-all shadow-xs active:scale-95 cursor-pointer"
            title="Detaylı Zaman Çizelgesini Aç"
          >
            <span>Detaylar</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. INTERACTIVE PROGRESS BAR WITH CHECKPOINT PINS */}
      <div className="space-y-2">
        <div
          onClick={() => setIsModalOpen(true)}
          className="relative h-3 w-full bg-canvas-subtle rounded-full overflow-hidden cursor-pointer group"
          title="Detaylı aşamaları görmek için tıklayın"
        >
          {/* Animated Fill Bar */}
          <div
            className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 rounded-full transition-all duration-500"
            style={{ width: `${overallPercentage}%` }}
          />
        </div>

        {/* Milestone Pin Headers */}
        <div className="grid grid-cols-4 gap-1 pt-1 text-center">
          {milestones.map((step) => {
            const isCompleted = step.status === 'completed';
            const isInProgress = step.status === 'in-progress';

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  setActiveSelectedStep(step.id);
                  setIsModalOpen(true);
                }}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className="flex items-center gap-1">
                  <div
                    className={`w-2 h-2 rounded-full transition-all ${
                      isCompleted
                        ? 'bg-blue-600 scale-110 ring-2 ring-blue-200 dark:ring-blue-900'
                        : isInProgress
                        ? 'bg-blue-500 animate-pulse'
                        : 'bg-line-strong '
                    }`}
                  />
                  <span
                    className={`text-[11px] font-semibold truncate transition-colors ${
                      isCompleted || isInProgress
                        ? 'text-fg font-bold'
                        : 'text-fg-subtle'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. DETAILED VERTICAL TIMELINE MODAL (Görseldeki Birebir Çizelge) */}
      {/* ========================================================================= */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Proje İlerleme & Aşama Zaman Çizelgesi"
        size="md"
        footer={
          <div className="flex items-center justify-between w-full">
            <span className="text-xs text-fg-muted font-mono">
              Tamamlanan: {completedCount} / {totalCount}
            </span>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsModalOpen(false)}
              className="text-xs font-bold"
            >
              Tamam
            </Button>
          </div>
        }
      >
        <div className="py-4 px-2 space-y-6">
          {/* Timeline Nodes Container (Görseldeki Birebir Çizgi ve İkonlar) */}
          <div className="relative pl-6 space-y-8">
            {/* Continuous Vertical Connecting Line */}
            <div className="absolute left-[13px] top-3 bottom-3 w-[2px] bg-line " />

            {milestones.map((step, _idx) => {
              const isCompleted = step.status === 'completed';
              const isInProgress = step.status === 'in-progress';

              return (
                <div
                  key={step.id}
                  onClick={() => toggleStepStatus(step.id)}
                  className="relative flex items-start gap-4 group cursor-pointer transition-all"
                  title="Durumu değiştirmek için tıklayın"
                >
                  {/* Step Status Icon Node (Görseldeki Mavi Dolu / Mavi Çember / Gri Çember) */}
                  <div
                    className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 ${
                      isCompleted
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                        : isInProgress
                        ? 'bg-surface border-2 border-blue-600 text-blue-600 shadow-sm'
                        : 'bg-surface border-2 border-line-strong text-fg-subtle'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="w-4 h-4 stroke-[3]" />
                    ) : (
                      <Clock className="w-3.5 h-3.5 stroke-[2.2]" />
                    )}
                  </div>

                  {/* Step Content: Timestamp, Title, Description */}
                  <div className="space-y-1 min-w-0 flex-1">
                    {/* Timestamp */}
                    <span className="text-[11px] font-medium text-fg-subtle block">
                      {step.date}
                    </span>

                    {/* Title & Status Badge */}
                    <div className="flex items-center gap-2">
                      <h4
                        className={`text-sm font-bold leading-tight ${
                          isCompleted || isInProgress
                            ? 'text-fg '
                            : 'text-fg-body '
                        }`}
                      >
                        {step.title}
                      </h4>
                      {isInProgress && (
                        <Badge size="sm" tone="accent" casing="normal">
                          Devam Ediyor
                        </Badge>
                      )}
                      {isCompleted && (
                        <Badge size="sm" tone="green" casing="normal">
                          Tamamlandı
                        </Badge>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-xs text-fg-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3 bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/60 rounded-2xl text-[11px] text-blue-700 dark:text-blue-300 flex items-center justify-between">
            <span>💡 İpucu: Aşamalara tıklayarak tamamlandı / devam ediyor durumunu canlı değiştirebilirsiniz.</span>
          </div>
        </div>
      </Modal>
    </div>
  );
};

