// Ported from MyUILibrary (SoftStatusPillBadge) onto kit tokens.
import * as React from "react";
import { X } from "@/lib/icons";

export type SoftBadgeVariant = 'primary' | 'success' | 'warning' | 'info' | 'destructive';

export interface SoftStatusPillBadgeProps {
  variant?: SoftBadgeVariant;
  children?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  withDot?: boolean;
  removable?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
  showAllShowcase?: boolean;
  className?: string;
}

const BADGE_STYLES: Record<
  SoftBadgeVariant,
  {
    bg: string;
    border: string;
    text: string;
    dot: string;
    defaultLabel: string;
  }
> = {
  primary: {
    bg: 'bg-[#EFF6FF] dark:bg-blue-950/40',
    border: 'border-[#DBEAFE] dark:border-blue-800/60',
    text: 'text-[#2563EB] dark:text-blue-400',
    dot: 'bg-[#2563EB]',
    defaultLabel: 'Primary',
  },
  success: {
    bg: 'bg-[#ECFDF5] dark:bg-emerald-950/40',
    border: 'border-[#D1FAE5] dark:border-emerald-800/60',
    text: 'text-[#059669] dark:text-emerald-400',
    dot: 'bg-[#059669]',
    defaultLabel: 'Success',
  },
  warning: {
    bg: 'bg-[#FFFBEB] dark:bg-amber-950/40',
    border: 'border-[#FEF3C7] dark:border-amber-800/60',
    text: 'text-[#D97706] dark:text-amber-400',
    dot: 'bg-[#D97706]',
    defaultLabel: 'Warning',
  },
  info: {
    bg: 'bg-[#F5F3FF] dark:bg-purple-950/40',
    border: 'border-[#EDE9FE] dark:border-purple-800/60',
    text: 'text-[#7C3AED] dark:text-purple-400',
    dot: 'bg-[#7C3AED]',
    defaultLabel: 'Info',
  },
  destructive: {
    bg: 'bg-[#FFF1F2] dark:bg-rose-950/40',
    border: 'border-[#FFE4E6] dark:border-rose-800/60',
    text: 'text-[#E11D48] dark:text-rose-400',
    dot: 'bg-[#E11D48]',
    defaultLabel: 'Destructive',
  },
};

export const SoftStatusPillBadge: React.FC<SoftStatusPillBadgeProps> = ({
  variant = 'primary',
  children,
  size = 'md',
  withDot = false,
  removable = false,
  onRemove,
  onClick,
  showAllShowcase = false,
  className = '',
}) => {
  const sizeConfig = {
    sm: {
      badge: 'px-2.5 py-0.5 text-xs rounded-lg gap-1.5',
      dot: 'w-1.5 h-1.5',
      icon: 'w-3 h-3',
    },
    md: {
      badge: 'px-3.5 py-1 text-xs sm:text-sm rounded-xl gap-2',
      dot: 'w-2 h-2',
      icon: 'w-3.5 h-3.5',
    },
    lg: {
      badge: 'px-4 py-1.5 text-sm sm:text-base rounded-2xl gap-2.5',
      dot: 'w-2.5 h-2.5',
      icon: 'w-4 h-4',
    },
  };

  const renderSingle = (v: SoftBadgeVariant, content?: React.ReactNode) => {
    const style = BADGE_STYLES[v];
    const sz = sizeConfig[size];

    return (
      <span
        key={v}
        onClick={onClick}
        className={`inline-flex items-center justify-center font-medium border transition-all duration-150 select-none shadow-2xs ${
          style.bg
        } ${style.border} ${style.text} ${sz.badge} ${
          onClick ? 'cursor-pointer hover:opacity-90 active:scale-98' : ''
        } ${className}`}
      >
        {withDot && (
          <span className={`rounded-full shrink-0 ${style.dot} ${sz.dot}`} />
        )}
        <span>{content || style.defaultLabel}</span>
        {removable && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove?.();
            }}
            className="hover:opacity-75 p-0.5 rounded-full cursor-pointer ml-0.5"
          >
            <X className={sz.icon} />
          </button>
        )}
      </span>
    );
  };

  if (showAllShowcase) {
    const variants: SoftBadgeVariant[] = [
      'primary',
      'success',
      'warning',
      'info',
      'destructive',
    ];
    return (
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        {variants.map((v) => renderSingle(v))}
      </div>
    );
  }

  return renderSingle(variant, children);
};

