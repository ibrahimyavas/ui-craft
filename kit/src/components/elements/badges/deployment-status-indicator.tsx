// Ported from MyUILibrary (DeploymentStatusIndicator) onto kit tokens.
import * as React from "react";

export type DeploymentStatusType = 'building' | 'ready' | 'error' | 'queued' | 'live';

export interface DeploymentStatusItem {
  id: DeploymentStatusType;
  label: string;
  dotColor: string;
  haloColor?: string;
  hasHalo: boolean;
  pulse?: boolean;
}

export const DEPLOYMENT_STATUS_CONFIG: Record<DeploymentStatusType, DeploymentStatusItem> = {
  building: {
    id: 'building',
    label: 'Building',
    dotColor: 'bg-[#F59E0B]', // Vibrant warm amber
    haloColor: 'bg-[#FEF3C7] dark:bg-amber-950/60 ring-4 ring-amber-400/30',
    hasHalo: true,
    pulse: true,
  },
  ready: {
    id: 'ready',
    label: 'Ready',
    dotColor: 'bg-[#0D9488]', // Vibrant emerald / teal
    hasHalo: false,
    pulse: false,
  },
  error: {
    id: 'error',
    label: 'Error',
    dotColor: 'bg-[#DC2626]', // Crimson red
    hasHalo: false,
    pulse: false,
  },
  queued: {
    id: 'queued',
    label: 'Queued',
    dotColor: 'bg-[#CBD5E1] ', // Cool muted slate
    hasHalo: false,
    pulse: false,
  },
  live: {
    id: 'live',
    label: 'Live',
    dotColor: 'bg-[#0284C7]', // Vibrant sky blue
    haloColor: 'bg-[#E0F2FE] dark:bg-sky-950/60 ring-4 ring-sky-400/30',
    hasHalo: true,
    pulse: true,
  },
};

export interface DeploymentStatusIndicatorProps {
  status?: DeploymentStatusType;
  customLabel?: string;
  size?: 'sm' | 'md' | 'lg';
  showAllShowcase?: boolean;
  animated?: boolean;
  dotOnly?: boolean;
  className?: string;
}

export const DeploymentStatusIndicator: React.FC<DeploymentStatusIndicatorProps> = ({
  status = 'building',
  customLabel,
  size = 'md',
  showAllShowcase = false,
  animated = true,
  dotOnly = false,
  className = '',
}) => {
  const sizeClasses = {
    sm: {
      dot: 'w-2 h-2',
      halo: 'w-4 h-4',
      text: 'text-xs',
      gap: 'gap-2.5',
    },
    md: {
      dot: 'w-2.5 h-2.5',
      halo: 'w-5 h-5',
      text: 'text-sm font-medium',
      gap: 'gap-3',
    },
    lg: {
      dot: 'w-3.5 h-3.5',
      halo: 'w-7 h-7',
      text: 'text-base font-semibold',
      gap: 'gap-3.5',
    },
  }[size];

  const renderSingleStatus = (st: DeploymentStatusType, lbl?: string) => {
    const config = DEPLOYMENT_STATUS_CONFIG[st] || DEPLOYMENT_STATUS_CONFIG.building;
    const displayText = lbl ?? config.label;

    return (
      <div
        className={`inline-flex items-center ${sizeClasses.gap} select-none font-sans ${className}`}
      >
        {/* Dot Container (with fixed width so labels align perfectly) */}
        <div className="w-5 h-5 flex items-center justify-center relative shrink-0">
          {config.hasHalo ? (
            <div
              className={`relative flex items-center justify-center ${sizeClasses.halo} rounded-full ${config.haloColor} transition-all`}
            >
              <div
                className={`${sizeClasses.dot} rounded-full ${config.dotColor} ${
                  config.pulse && animated ? 'animate-pulse' : ''
                }`}
              />
            </div>
          ) : (
            <div
              className={`${sizeClasses.dot} rounded-full ${config.dotColor} shadow-xs`}
            />
          )}
        </div>

        {/* Text Label */}
        {!dotOnly && (
          <span className={`${sizeClasses.text} text-fg tracking-tight`}>
            {displayText}
          </span>
        )}
      </div>
    );
  };

  if (!showAllShowcase) {
    return renderSingleStatus(status, customLabel);
  }

  // Showcase Mode: Stacks all 5 statuses exactly matching the user screenshot
  return (
    <div
      className={`inline-flex flex-col items-start space-y-4 p-6 bg-surface rounded-2xl border border-line/90 shadow-xs ${className}`}
    >
      {(['building', 'ready', 'error', 'queued', 'live'] as DeploymentStatusType[]).map((st) => (
        <div key={st} className="flex items-center">
          {renderSingleStatus(st)}
        </div>
      ))}
    </div>
  );
};

