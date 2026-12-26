// Ported from MyUILibrary (TrendMetricPillBadge) onto kit tokens.
import * as React from "react";
import { ArrowUp, ArrowDown, ArrowRight } from "@/lib/icons";

export type TrendDirection = 'up' | 'down' | 'neutral';

export interface TrendMetricPillBadgeProps {
  value?: string | number;
  direction?: TrendDirection;
  size?: 'sm' | 'md' | 'lg';
  showAllShowcase?: boolean;
  className?: string;
  onClick?: () => void;
}

export const TrendMetricPillBadge: React.FC<TrendMetricPillBadgeProps> = ({
  value = '13.3%',
  direction = 'up',
  size = 'md',
  showAllShowcase = false,
  className = '',
  onClick,
}) => {
  const sizeConfig = {
    sm: {
      container: 'px-2.5 py-1 text-xs gap-2 rounded-lg',
      iconBox: 'w-5 h-5 rounded-md text-[10px]',
      iconSize: 'w-3 h-3',
    },
    md: {
      container: 'px-3.5 py-1.5 text-xs sm:text-sm gap-2.5 rounded-xl',
      iconBox: 'w-6 h-6 rounded-lg text-xs',
      iconSize: 'w-3.5 h-3.5',
    },
    lg: {
      container: 'px-4 py-2 text-sm sm:text-base gap-3 rounded-2xl',
      iconBox: 'w-7 h-7 rounded-xl text-sm',
      iconSize: 'w-4 h-4',
    },
  };

  const getStyleByDirection = (dir: TrendDirection) => {
    switch (dir) {
      case 'up':
        return {
          textColor: 'text-emerald-700 dark:text-emerald-400',
          iconBoxBg: 'bg-[#CEF5E3] dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300',
          Icon: ArrowUp,
        };
      case 'down':
        return {
          textColor: 'text-rose-600 dark:text-rose-400',
          iconBoxBg: 'bg-[#FEE3E2] dark:bg-rose-950/60 text-rose-700 dark:text-rose-300',
          Icon: ArrowDown,
        };
      case 'neutral':
      default:
        return {
          textColor: 'text-fg ',
          iconBoxBg: 'bg-[#F0F2F5] text-fg ',
          Icon: ArrowRight,
        };
    }
  };

  const renderBadge = (val: string | number, dir: TrendDirection) => {
    const { textColor, iconBoxBg, Icon } = getStyleByDirection(dir);
    const sz = sizeConfig[size];

    return (
      <div
        onClick={onClick}
        className={`inline-flex items-center bg-surface border border-line/90 shadow-2xs select-none font-sans cursor-pointer hover:border-line-strong transition-colors ${sz.container} ${className}`}
      >
        {/* Metric Value */}
        <span className={`font-bold tracking-tight ${textColor}`}>
          {typeof val === 'number' ? `${val}%` : val}
        </span>

        {/* Square Icon Pill */}
        <div
          className={`flex items-center justify-center shrink-0 font-bold ${sz.iconBox} ${iconBoxBg}`}
        >
          <Icon className={sz.iconSize} strokeWidth={2.5} />
        </div>
      </div>
    );
  };

  if (showAllShowcase) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
        {renderBadge('13.3%', 'up')}
        {renderBadge('1.9%', 'down')}
        {renderBadge('0.6%', 'neutral')}
      </div>
    );
  }

  return renderBadge(value, direction);
};

