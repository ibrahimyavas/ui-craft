// Ported from MyUILibrary (MultiVariantPillBadgeMatrix) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { Tag, Mail, Zap,    X } from "@/lib/icons";

export type PillVariant = 'ghost' | 'solid' | 'light' | 'outline';
export type PillColor = 'neutral' | 'emerald' | 'purple' | 'amber' | 'rose';

export interface PillBadgeProps {
  label: string;
  variant?: PillVariant;
  color?: PillColor;
  icon?: React.ReactNode;
  active?: boolean;
  removable?: boolean;
  counter?: number | string;
  onClick?: () => void;
  onRemove?: () => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const getPillStyles = (
  variant: PillVariant = 'solid',
  color: PillColor = 'neutral',
  active: boolean = false
): string => {
  // Base classes for rounded pill
  const base =
    'inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-medium transition-all duration-200 cursor-pointer select-none';

  switch (color) {
    case 'neutral':
      if (variant === 'ghost') {
        return `${base} text-fg hover:bg-canvas-subtle ${
          active ? 'bg-canvas-subtle font-bold' : ''
        }`;
      }
      if (variant === 'solid') {
        return `${base} bg-[#18181B] text-white hover:bg-black shadow-xs active:scale-95 ${
          active ? 'ring-2 ring-line-strong ring-offset-1' : ''
        }`;
      }
      if (variant === 'light') {
        return `${base} bg-blue-50/80 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 hover:bg-blue-100/80 ${
          active ? 'ring-2 ring-blue-400 font-bold' : ''
        }`;
      }
      if (variant === 'outline') {
        return `${base} border border-blue-400/80 text-blue-600 dark:text-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 ${
          active ? 'bg-blue-50 dark:bg-blue-950/60 font-bold' : ''
        }`;
      }
      break;

    case 'emerald':
      if (variant === 'ghost') {
        return `${base} text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 ${
          active ? 'bg-emerald-50 dark:bg-emerald-950/60 font-bold' : ''
        }`;
      }
      if (variant === 'solid') {
        return `${base} bg-[#10B981] text-white hover:bg-emerald-600 shadow-xs active:scale-95 ${
          active ? 'ring-2 ring-emerald-400 ring-offset-1' : ''
        }`;
      }
      if (variant === 'light') {
        return `${base} bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 hover:bg-emerald-100/80 ${
          active ? 'ring-2 ring-emerald-400 font-bold' : ''
        }`;
      }
      if (variant === 'outline') {
        return `${base} border border-emerald-500/80 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 ${
          active ? 'bg-emerald-50 dark:bg-emerald-950/60 font-bold' : ''
        }`;
      }
      break;

    case 'purple':
      if (variant === 'ghost') {
        return `${base} text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/50 ${
          active ? 'bg-purple-50 dark:bg-purple-950/60 font-bold' : ''
        }`;
      }
      if (variant === 'solid') {
        return `${base} bg-[#8B5CF6] text-white hover:bg-purple-600 shadow-xs active:scale-95 ${
          active ? 'ring-2 ring-purple-400 ring-offset-1' : ''
        }`;
      }
      if (variant === 'light') {
        return `${base} bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400 hover:bg-purple-100/80 ${
          active ? 'ring-2 ring-purple-400 font-bold' : ''
        }`;
      }
      if (variant === 'outline') {
        return `${base} border border-purple-500/80 text-purple-600 dark:text-purple-400 hover:bg-purple-50/50 dark:hover:bg-purple-950/30 ${
          active ? 'bg-purple-50 dark:bg-purple-950/60 font-bold' : ''
        }`;
      }
      break;

    case 'amber':
      if (variant === 'ghost') {
        return `${base} text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/50 ${
          active ? 'bg-amber-50 dark:bg-amber-950/60 font-bold' : ''
        }`;
      }
      if (variant === 'solid') {
        return `${base} bg-[#F59E0B] text-white hover:bg-amber-600 shadow-xs active:scale-95 ${
          active ? 'ring-2 ring-amber-400 ring-offset-1' : ''
        }`;
      }
      if (variant === 'light') {
        return `${base} bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400 hover:bg-amber-100/80 ${
          active ? 'ring-2 ring-amber-400 font-bold' : ''
        }`;
      }
      if (variant === 'outline') {
        return `${base} border border-amber-500/80 text-amber-600 dark:text-amber-400 hover:bg-amber-50/50 dark:hover:bg-amber-950/30 ${
          active ? 'bg-amber-50 dark:bg-amber-950/60 font-bold' : ''
        }`;
      }
      break;

    case 'rose':
      if (variant === 'ghost') {
        return `${base} text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 ${
          active ? 'bg-rose-50 dark:bg-rose-950/60 font-bold' : ''
        }`;
      }
      if (variant === 'solid') {
        return `${base} bg-[#EF4444] text-white hover:bg-rose-600 shadow-xs active:scale-95 ${
          active ? 'ring-2 ring-rose-400 ring-offset-1' : ''
        }`;
      }
      if (variant === 'light') {
        return `${base} bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400 hover:bg-rose-100/80 ${
          active ? 'ring-2 ring-rose-400 font-bold' : ''
        }`;
      }
      if (variant === 'outline') {
        return `${base} border border-rose-500/80 text-rose-600 dark:text-rose-400 hover:bg-rose-50/50 dark:hover:bg-rose-950/30 ${
          active ? 'bg-rose-50 dark:bg-rose-950/60 font-bold' : ''
        }`;
      }
      break;
  }

  return base;
};

export const PillBadge: React.FC<PillBadgeProps> = ({
  label,
  variant = 'solid',
  color = 'neutral',
  icon,
  active = false,
  removable = false,
  counter,
  onClick,
  onRemove,
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'text-[11px] py-0.5 px-2.5',
    md: 'text-xs py-1.5 px-3.5',
    lg: 'text-sm py-2 px-4',
  }[size];

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${getPillStyles(variant, color, active)} ${sizeClasses} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{label}</span>
      {counter !== undefined && (
        <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-fg/10 ">
          {counter}
        </span>
      )}
      {removable && (
        <span
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className="ml-1 -mr-1 p-0.5 rounded-full hover:bg-fg/85 transition-colors"
        >
          <X className="w-3 h-3" />
        </span>
      )}
    </button>
  );
};

export interface MultiVariantPillBadgeMatrixProps {
  title?: string;
  subtitle?: string;
  showCodeSnippet?: boolean;
  onSelectBadge?: (item: { color: PillColor; variant: PillVariant; label: string }) => void;
  className?: string;
}

export const MultiVariantPillBadgeMatrix: React.FC<MultiVariantPillBadgeMatrixProps> = ({
  title = 'Çok Varyantlı Rozet & Hap Matrisi (Multi-Variant Pill Matrix)',
  subtitle = '5 tema rengi ve 4 farklı stil (Ghost, Solid, Light, Outline)',
  showCodeSnippet: _showCodeSnippet = true,
  onSelectBadge,
  className = '',
}) => {
  const [selectedKey, setSelectedKey] = useState<string | null>('neutral-solid');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const colors: PillColor[] = ['neutral', 'emerald', 'purple', 'amber', 'rose'];
  const variants: { id: PillVariant; label: string; icon: React.ReactNode }[] = [
    { id: 'ghost', label: 'Ghost', icon: <Tag className="w-3.5 h-3.5" /> },
    { id: 'solid', label: 'Solid', icon: <Mail className="w-3.5 h-3.5" /> },
    { id: 'light', label: 'light', icon: <Zap className="w-3.5 h-3.5" /> },
    { id: 'outline', label: 'outline', icon: <Tag className="w-3.5 h-3.5" /> },
  ];

  const handlePillClick = (color: PillColor, variant: PillVariant, label: string) => {
    const key = `${color}-${variant}`;
    setSelectedKey(key);
    onSelectBadge?.({ color, variant, label });
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div
      className={`w-full max-w-xl mx-auto p-6 sm:p-8 bg-surface border border-line/90 rounded-3xl shadow-sm space-y-6 select-none ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-fg tracking-tight">{title}</h3>
          <p className="text-xs text-fg-muted ">{subtitle}</p>
        </div>
        {selectedKey && (
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-canvas-subtle text-fg-body ">
            {copiedKey ? '✓ Seçildi' : selectedKey}
          </span>
        )}
      </div>

      {/* The Exact 5x4 Grid Matrix from User's Image */}
      <div className="space-y-3.5 pt-2">
        {colors.map((color) => (
          <div key={color} className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-center">
            {variants.map((v) => {
              const key = `${color}-${v.id}`;
              const isSelected = selectedKey === key;

              return (
                <div key={v.id} className="flex justify-center">
                  <PillBadge
                    label={v.label}
                    variant={v.id}
                    color={color}
                    icon={v.icon}
                    active={isSelected}
                    onClick={() => handlePillClick(color, v.id, v.label)}
                    className="w-full sm:w-auto justify-center"
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

