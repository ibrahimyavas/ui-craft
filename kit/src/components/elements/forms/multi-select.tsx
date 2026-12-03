// Ported from MyUILibrary (MultiSelect) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useKitConfig } from "@/lib/kit-config";
import { Check, ChevronDown, Search, X, CheckSquare,  RotateCcw } from "@/lib/icons";
import { Badge } from "@/components/ui/badge";

export interface MultiSelectOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
  color?: string;
}

export interface MultiSelectProps {
  options: MultiSelectOption[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  label?: string;
  searchable?: boolean;
  className?: string;
  width?: string;
  align?: 'left' | 'right';
  icon?: React.ReactNode;
  showTagsOnTrigger?: boolean;
}

export const MultiSelect: React.FC<MultiSelectProps> = ({
  options,
  selectedValues,
  onChange,
  placeholder = 'Seçiniz...',
  label,
  searchable = true,
  className,
  width = 'w-64',
  align = 'left',
  icon,
  showTagsOnTrigger: _showTagsOnTrigger = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const { getBorderRadiusClass, contrastMode } = useKitConfig();

  const radiusClass = getBorderRadiusClass('button');
  const selectedCount = selectedValues.length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const filteredOptions = searchable
    ? options.filter((opt) => opt.label.toLowerCase().includes(searchTerm.toLowerCase()))
    : options;

  const toggleOption = (val: string) => {
    if (selectedValues.includes(val)) {
      onChange(selectedValues.filter((v) => v !== val));
    } else {
      onChange([...selectedValues, val]);
    }
  };


  const selectAll = () => {
    onChange(options.map((opt) => opt.value));
  };

  const clearAll = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    onChange([]);
  };

  return (
    <div ref={containerRef} className={cn('relative inline-block text-left', className)}>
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
          'flex items-center justify-between gap-2 px-3.5 py-2 text-xs font-semibold transition-all select-none min-h-[38px]',
          radiusClass,
          contrastMode === 'high'
            ? 'border-2 border-slate-900 bg-surface text-fg '
            : 'border border-line bg-surface text-fg hover:border-line-strong shadow-sm',
          selectedCount > 0 && (contrastMode === 'high' ? 'ring-1 ring-slate-900' : 'border-blue-500/80 bg-blue-50/20 dark:bg-blue-950/20')
        )}
      >
        <div className="flex items-center gap-1.5 flex-wrap max-w-[220px]">
          {icon && <span className="text-fg-subtle shrink-0 mr-0.5">{icon}</span>}
          {selectedCount === 0 ? (
            <span className="text-fg-subtle ">{placeholder}</span>
          ) : (
            <div className="flex items-center gap-1.5">
              <Badge tone="accent" size="sm" dot casing="normal">
                {selectedCount} Seçili
              </Badge>
              {selectedCount <= 2 && (
                <span className="text-fg truncate font-bold text-[11px]">
                  {selectedValues
                    .map((v) => options.find((o) => o.value === v)?.label)
                    .filter(Boolean)
                    .join(', ')}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0 ml-1">
          {selectedCount > 0 && (
            <span
              onClick={clearAll}
              className="p-0.5 rounded-full hover:bg-line text-fg-subtle hover:text-fg-body"
              title="Filtreleri Temizle"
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
            'absolute mt-2 z-50 p-2 shadow-2xl border animate-slide-up',
            width,
            radiusClass,
            align === 'right' ? 'right-0' : 'left-0',
            contrastMode === 'high'
              ? 'bg-surface border-2 border-slate-900 text-fg '
              : 'bg-surface/95 backdrop-blur-xl border-line '
          )}
        >
          {/* Search bar inside multi-select */}
          {searchable && (
            <div className="p-1 mb-2">
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 absolute left-2.5 text-fg-subtle" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Seçeneklerde ara..."
                  autoFocus
                  className="w-full text-xs pl-8 pr-2 py-1.5 rounded-lg bg-canvas-subtle border-none focus:outline-none focus:ring-1 focus:ring-blue-500 text-fg placeholder:text-fg-subtle"
                />
              </div>
            </div>
          )}

          {/* Quick Action Buttons (Select All / Clear All) */}
          <div className="flex items-center justify-between px-2 pb-2 mb-1 border-b border-line text-[11px] font-semibold text-fg-muted">
            <button
              type="button"
              onClick={selectAll}
              className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              <CheckSquare className="w-3 h-3" /> Tümünü Seç
            </button>
            <button
              type="button"
              onClick={() => clearAll()}
              className="text-rose-500 hover:underline flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Temizle
            </button>
          </div>

          {/* Options Checklist */}
          <div className="max-h-56 overflow-y-auto space-y-0.5">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const isSelected = selectedValues.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => toggleOption(opt.value)}
                    className={cn(
                      'w-full flex items-center justify-between px-2.5 py-1.5 text-xs rounded-lg text-left transition-colors select-none group',
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 font-bold'
                        : 'text-fg hover:bg-canvas-subtle '
                    )}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {/* Checkbox indicator */}
                      <div
                        className={cn(
                          'w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0',
                          isSelected
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'border-line-strong bg-surface '
                        )}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>

                      {opt.icon && <span className="shrink-0">{opt.icon}</span>}
                      <span className="truncate">{opt.label}</span>
                    </div>

                    {opt.badge && (
                      <Badge size="sm" tone={isSelected ? 'brand' : 'neutral'} className="shrink-0 ml-1" casing="normal">
                        {opt.badge}
                      </Badge>
                    )}
                  </button>
                );
              })
            ) : (
              <div className="py-4 text-center text-xs text-fg-subtle">Eşleşen öğe bulunamadı</div>
            )}
          </div>

          {/* Footer selected tag chips ("Neyin seçildiği belirgin olsun") */}
          {selectedCount > 0 && (
            <div className="pt-2 mt-2 border-t border-line flex items-center justify-between text-[11px] text-fg-muted">
              <span>{selectedCount} adet seçildi</span>
              <span className="font-bold text-blue-600 dark:text-blue-400">Aktif</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
