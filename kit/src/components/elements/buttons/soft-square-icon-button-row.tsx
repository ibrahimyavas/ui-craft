// Ported from MyUILibrary (SoftSquareIconButtonRow) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Star, CheckCircle2, Clock, AlertCircle } from "@/lib/icons";

export interface SoftSquareIconItem {
  id: string;
  icon: React.ElementType;
  variant?: 'gray-solid' | 'white-outline' | 'rose-solid' | 'blue-solid' | 'emerald-solid';
  active?: boolean;
  tooltip?: string;
  onClick?: () => void;
}

export interface SoftSquareIconButtonRowProps {
  items?: SoftSquareIconItem[];
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const SoftSquareIconButtonRow: React.FC<SoftSquareIconButtonRowProps> = ({
  items,
  size = 'md',
  className = '',
}) => {
  const [activeId, setActiveId] = useState<string>('star');

  const defaultItems: SoftSquareIconItem[] = [
    {
      id: 'star',
      icon: Star,
      variant: 'gray-solid', // Görseldeki 1. buton: Yumuşak gri dolgulu
      tooltip: 'Yıldızla / Favori',
    },
    {
      id: 'check',
      icon: CheckCircle2,
      variant: 'white-outline', // Görseldeki 2. buton: Beyaz çerçeveli
      tooltip: 'Onayla / Tamamlandı',
    },
    {
      id: 'clock',
      icon: Clock,
      variant: 'white-outline', // Görseldeki 3. buton: Beyaz çerçeveli
      tooltip: 'Süre / Geçmiş',
    },
    {
      id: 'alert',
      icon: AlertCircle,
      variant: 'rose-solid', // Görseldeki 4. buton: Yumuşak pastel kırmızı dolgulu
      tooltip: 'Uyarı / Hata',
    },
  ];

  const currentItems = items || defaultItems;

  const sizeClasses = {
    sm: 'w-9 h-9 rounded-xl',
    md: 'w-12 h-12 rounded-2xl', // Görseldeki oran
    lg: 'w-14 h-14 rounded-2xl',
  }[size];

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }[size];

  const getVariantClasses = (variant: SoftSquareIconItem['variant']) => {
    switch (variant) {
      case 'gray-solid':
        return 'bg-[#E4E4E7] text-fg hover:bg-line-strong border border-transparent';
      case 'white-outline':
        return 'bg-surface border border-line text-fg hover:border-line-strong shadow-2xs';
      case 'rose-solid':
        return 'bg-[#FEE2E2] dark:bg-rose-950/40 text-fg dark:text-rose-200 hover:bg-rose-200 dark:hover:bg-rose-900/60 border border-transparent';
      case 'blue-solid':
        return 'bg-blue-100 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 hover:bg-blue-200 border border-transparent';
      case 'emerald-solid':
        return 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 hover:bg-emerald-200 border border-transparent';
      default:
        return 'bg-surface border border-line text-fg';
    }
  };

  return (
    <div className={`inline-flex items-center gap-3.5 select-none font-sans ${className}`}>
      {currentItems.map((item) => {
        const Icon = item.icon;
        const isSelected = activeId === item.id;

        return (
          <button
            key={item.id}
            type="button"
            title={item.tooltip}
            onClick={() => {
              setActiveId(item.id);
              item.onClick?.();
            }}
            className={`relative flex items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer ${sizeClasses} ${getVariantClasses(
              item.variant
            )} ${isSelected ? 'ring-2 ring-line-strong ' : ''}`}
          >
            <Icon className={`${iconSizes} stroke-[1.75]`} />
          </button>
        );
      })}
    </div>
  );
};

