// Ported from MyUILibrary (DropdownMenu) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useKitConfig } from "@/lib/kit-config";
import { Check, ChevronDown, Search, X } from "@/lib/icons";
import { Badge } from "@/components/ui/badge";

export interface DropdownOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
  description?: string;
}

export interface DropdownMenuProps {
  options: DropdownOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  searchable?: boolean;
  clearable?: boolean;
  className?: string;
  width?: string;
  align?: 'left' | 'right';
  icon?: React.ReactNode;
}

export const DropdownMenu: React.FC<DropdownMenuProps> = ({
  options,
  value,
  onChange,
  placeholder = 'Seçiniz...',
  label,
  searchable = false,
  clearable = false,
  className,
  width = 'w-56',
  align = 'left',
  icon,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { getBorderRadiusClass, contrastMode } = useKitConfig();

  const radiusClass = getBorderRadiusClass('button');
  const selectedOption = options.find((opt) => opt.value === value);

  // Handle outside click to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Filter options if searchable
  const filteredOptions = searchable
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
        opt.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

  const handleSelect = (val: string) => {
    onChange?.(val);
    setIsOpen(false);
    setSearchTerm('');
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange?.('');
  };

  return (
    <div ref={dropdownRef} className={cn('relative inline-block text-left', className)}>
      {label && (
        <label className="block text-xs font-semibold text-fg mb-1.5">
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'flex items-center justify-between gap-2 px-3.5 py-2 text-xs font-semibold transition-all select-none',
          radiusClass,
          contrastMode === 'high'
            ? 'border-2 border-slate-900 bg-surface text-fg '
            : 'border border-line bg-surface text-fg hover:border-line-strong shadow-sm',
          selectedOption && (contrastMode === 'high' ? 'ring-1 ring-slate-900' : 'border-blue-500/80 bg-blue-50/20 dark:bg-blue-950/20')
        )}
      >
        <div className="flex items-center gap-2 truncate">
          {icon && <span className="text-fg-subtle shrink-0">{icon}</span>}
          {selectedOption ? (
            <span className="flex items-center gap-1.5 truncate font-bold text-fg ">
              {selectedOption.icon}
              {selectedOption.label}
            </span>
          ) : (
            <span className="text-fg-subtle ">{placeholder}</span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0 ml-1">
          {clearable && selectedOption && (
            <span
              onClick={handleClear}
              className="p-0.5 rounded-full hover:bg-line text-fg-subtle hover:text-fg-body"
            >
              <X className="w-3 h-3" />
            </span>
          )}
          <ChevronDown
            className={cn('w-3.5 h-3.5 text-fg-subtle transition-transform duration-200', isOpen && 'rotate-180')}
          />
        </div>
      </button>

      {/* Dropdown Menu Popup */}
      {isOpen && (
        <div
          className={cn(
            'absolute mt-2 z-50 p-1.5 shadow-2xl border animate-slide-up',
            width,
            radiusClass,
            align === 'right' ? 'right-0' : 'left-0',
            contrastMode === 'high'
              ? 'bg-surface border-2 border-slate-900 text-fg '
              : 'bg-surface/95 backdrop-blur-xl border-line '
          )}
        >
          {/* Optional Search Input Inside Dropdown */}
          {searchable && (
            <div className="p-1.5 border-b border-line mb-1">
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 absolute left-2.5 text-fg-subtle" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filtrelerde ara..."
                  autoFocus
                  className="w-full text-xs pl-8 pr-2 py-1.5 rounded-lg bg-canvas-subtle border-none focus:outline-none focus:ring-1 focus:ring-blue-500 text-fg placeholder:text-fg-subtle"
                />
              </div>
            </div>
          )}

          {/* Options List */}
          <div className="max-h-60 overflow-y-auto space-y-0.5">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelect(opt.value)}
                    className={cn(
                      'w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl text-left transition-colors select-none group',
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 font-bold'
                        : 'text-fg hover:bg-canvas-subtle '
                    )}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {opt.icon && <span className="shrink-0">{opt.icon}</span>}
                      <div className="truncate">
                        <p className="truncate">{opt.label}</p>
                        {opt.description && (
                          <p className="text-[10px] text-fg-subtle font-normal truncate">
                            {opt.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      {opt.badge && (
                        <Badge size="sm" tone={isSelected ? 'brand' : 'neutral'} casing="normal">
                          {opt.badge}
                        </Badge>
                      )}
                      {isSelected && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />}
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="py-4 text-center text-xs text-fg-subtle">Sonuç bulunamadı</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
